import { readFile } from 'node:fs/promises';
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

const documents = records.map(({ slug, ...record }, catalogOrder) => {
  const trip = { ...record, slug };
  const base = {
    ...record,
    _id: `itinerary-${slug}`,
    _type: 'itinerary',
    slug: { _type: 'slug', current: slug },
    catalogOrder,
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
    routeStops: itineraryStops.map(({ id, name, coordinates, ...stop }) => ({
      _type: 'itineraryStop',
      _key: id,
      name,
      ...stop,
      point: { _type: 'geopoint', lat: coordinates[0], lng: coordinates[1] },
    })),
  };
});

if (process.argv.includes('--dry-run')) {
  console.log(`Prepared ${documents.length} itineraries. No changes sent to Sanity.`);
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
const missing = documents.filter(document => !existingSlugs.has(document.slug.current));

if (missing.length) {
  const transaction = client.transaction();
  for (const document of missing) transaction.createIfNotExists(document);
  await transaction.commit({ visibility: 'sync' });
}

const imported = await allVersions.fetch('*[_type == "itinerary" && slug.current in $slugs][].slug.current', {
  slugs: documents.map(document => document.slug.current),
});
if (new Set(imported).size !== documents.length) throw new Error('Some itinerary slugs are missing from the dataset.');
console.log(`Verified ${documents.length} itinerary URLs in ${projectId}/${dataset}. Added ${missing.length}, kept ${documents.length - missing.length} existing.`);
