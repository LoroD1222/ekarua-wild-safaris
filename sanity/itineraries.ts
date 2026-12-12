import 'server-only';

import { createClient } from '@sanity/client';
import { cache } from 'react';
import { itineraries, type Itinerary, type ItineraryCard } from '../content/itineraries';
import { withStageAccommodation } from '../content/itinerary-accommodation';
import retiredItineraries from '../content/retired-itineraries.json';
import { sanityApiVersion, sanityDataset, sanityProjectId } from './env';

const client = sanityProjectId && createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  useCdn: false,
  perspective: 'published',
  token: process.env.SANITY_API_READ_TOKEN || undefined,
});

const retiredSlugs = retiredItineraries.map(trip => trip.slug);
const documents = '*[_type == "itinerary" && _id in path("*") && defined(slug.current) && !(slug.current in $retiredSlugs)]';
const photo = '{"src": asset->url, alt, position, "uploaded": true}';
const stagePhoto = `coalesce(select(defined(photo.asset->url) => photo${photo}), originalPhoto)`;
const stayFields = `{lodge, area, description, caption, "photo": ${stagePhoto}}`;
const cardFields = `
  "slug": slug.current, title, category, days, "price": coalesce(price, 0),
  "destination": coalesce(destination, []), alsoListedUnder, hero, coverAlt,
  "cover": select(defined(cover.asset->url) => cover${photo})
`;
const detailFields = `
  ${cardFields}, summary, highlights[]{label, icon},
  "overview": coalesce(overview, []),
  "included": coalesce(included, []),
  "excluded": coalesce(excluded, []),
  "stages": coalesce(stages[]{
    label, name, place, "paragraphs": coalesce(paragraphs, []), meals, note, accommodationNote,
    "photo": ${stagePhoto},
    "stay": coalesce(accommodation->${stayFields}, stay${stayFields})
  }, []),
  routeStops[]{name, days, targetDay, dayLabel, "coordinates": [point.lat, point.lng]}
`;

const requestOptions = { next: { revalidate: 60 } };

export const getItineraryCards = cache(async (): Promise<ItineraryCard[]> => {
  if (!client) return itineraries;
  return client.fetch<ItineraryCard[]>(
    `${documents} | order(select(defined(source) => 1, 0) asc, coalesce(catalogOrder, 1000) asc, _createdAt asc){${cardFields}}`,
    { retiredSlugs },
    requestOptions,
  );
});

export const getItineraryBySlug = cache(async (slug: string): Promise<Itinerary | null> => {
  const bundled = itineraries.find(trip => trip.slug === slug);
  const trip = client ? await client.fetch<Itinerary | null>(
    `${documents}[slug.current == $slug][0]{${detailFields}}`,
    { slug, retiredSlugs },
    requestOptions,
  ) : bundled ?? null;
  return trip && withStageAccommodation(trip, bundled);
});
