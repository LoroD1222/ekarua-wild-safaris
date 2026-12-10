import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { createClient } from '@sanity/client';
import { migrationDays } from '../design/migration-days.ts';
import { itineraryStops } from '../components/itinerary-route.ts';
import { maraExcluded, maraIncluded, maraOverview, maraSlug, maraSummary } from '../content/mara-river.ts';
import { withStageAccommodation } from '../content/itinerary-accommodation.ts';
import { itineraryHighlights, migrationHighlights } from '../content/itinerary-highlights.ts';

const records = JSON.parse(await readFile(new URL('../content/itineraries.json', import.meta.url), 'utf8'));

const originalPhoto = photo => photo && { _type: 'originalItineraryPhoto', ...photo };
const stageDocument = (stage, index) => ({
  _key: `stage-${index + 1}`,
  _type: 'itineraryStage',
  ...stage,
});
const stopDocument = ({ coordinates: [lat, lng], ...stop }, key) => ({
  _type: 'itineraryStop',
  _key: key,
  ...stop,
  point: { _type: 'geopoint', lat, lng },
});

const documents = records.map(({ slug, routeStops, ...record }, catalogOrder) => {
  const trip = { ...record, slug, routeStops };
  const base = {
    ...record,
    _id: `itinerary-${slug}`,
    _type: 'itinerary',
    slug: { _type: 'slug', current: slug },
    catalogOrder,
    routeStops: routeStops?.map((stop, index) => stopDocument(stop, `stop-${index + 1}`)),
    stages: withStageAccommodation(trip, trip).stages.map(stageDocument),
    highlights: itineraryHighlights(trip, slug === maraSlug ? migrationHighlights : undefined).map((item, index) => ({
      _type: 'itineraryHighlight',
      _key: `highlight-${index + 1}`,
      ...item,
    })),
  };
  if (slug !== maraSlug) return base;

  return {
    ...base,
    summary: maraSummary,
    overview: maraOverview,
    included: maraIncluded,
    excluded: maraExcluded,
    stages: migrationDays.map(({ number, title, photo, stay, meals, place, paragraphs, note }) =>
      stageDocument({
        label: `Day ${number}`,
        name: title,
        place,
        paragraphs,
        originalPhoto: originalPhoto(photo),
        meals,
        note,
        stay: stay && {
          lodge: stay.lodge,
          area: stay.area,
          description: stay.description,
          caption: stay.caption,
          originalPhoto: originalPhoto(stay.photo),
        },
      }, number - 1),
    ),
    routeStops: itineraryStops.map(({ id, ...stop }) => stopDocument(stop, id)),
  };
});

const arguments_ = process.argv.slice(2);
const draft = arguments_.includes('--draft');
const requestedSlugs = arguments_.filter(argument => argument !== '--dry-run' && argument !== '--draft');
if (draft && !requestedSlugs.length) throw new Error('List itinerary slugs to import as drafts.');
const selected = requestedSlugs.length
  ? documents.filter(document => requestedSlugs.includes(document.slug.current))
  : documents;
if (requestedSlugs.some(slug => !selected.some(document => document.slug.current === slug))) {
  throw new Error('One or more requested itinerary slugs are missing from the catalog.');
}

if (process.argv.includes('--dry-run')) {
  console.log(`Prepared ${selected.length} itineraries. No changes sent to Sanity.`);
  process.exit(0);
}

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET || 'production';
const token = process.env.SANITY_AUTH_TOKEN;
if (!projectId || !token) {
  throw new Error('Set SANITY_STUDIO_PROJECT_ID and a write-capable SANITY_AUTH_TOKEN in studio/.env.local to run the import.');
}

const client = createClient({ projectId, dataset, token, apiVersion: '2025-02-19', useCdn: false, perspective: 'published' });
const allVersions = client.withConfig({ perspective: 'raw' });
const slugsQuery = '*[_type == "itinerary" && defined(slug.current)][].slug.current';
const existing = await allVersions.fetch(slugsQuery);
const existingSlugs = new Set(existing);
const missing = selected.filter(document => !existingSlugs.has(document.slug.current));

const publicDirectory = new URL('../public/', import.meta.url);
async function uploadCover(document) {
  if (!document.cover) return document;
  const { src, alt } = document.cover;
  const imageUrl = new URL(`.${src}`, publicDirectory);
  if (!src.startsWith('/') || !imageUrl.href.startsWith(publicDirectory.href)) {
    throw new Error(`Expected a local public cover image for ${document.slug.current}.`);
  }
  const asset = await client.assets.upload('image', await readFile(imageUrl), { filename: basename(src) });
  return { ...document, cover: { _type: 'itineraryPhoto', alt, asset: { _type: 'reference', _ref: asset._id } } };
}

if (missing.length) {
  const ready = await Promise.all(missing.map(uploadCover));
  const transaction = client.transaction();
  for (const document of ready) {
    transaction.createIfNotExists(draft ? { ...document, _id: `drafts.${document._id}` } : document);
  }
  await transaction.commit({ visibility: 'sync' });
}

const imported = await allVersions.fetch('*[_type == "itinerary" && slug.current in $slugs][].slug.current', {
  slugs: selected.map(document => document.slug.current),
});
if (new Set(imported).size !== selected.length) throw new Error('Some itinerary slugs are missing from the dataset.');
console.log(`Verified ${selected.length} itinerary URLs in ${projectId}/${dataset}. Added ${missing.length}, kept ${selected.length - missing.length} existing.`);
