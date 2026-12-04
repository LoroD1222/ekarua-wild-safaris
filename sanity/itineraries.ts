import 'server-only';

import { createClient } from '@sanity/client';
import { cache } from 'react';
import { itineraries, type Itinerary, type ItineraryCard } from '../content/itineraries';
import { withStageAccommodation } from '../content/itinerary-accommodation';
import { maraSlug } from '../content/mara-river';
import { sanityApiVersion, sanityDataset, sanityProjectId } from './env';

const client = sanityProjectId && createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  useCdn: false,
  perspective: 'published',
  token: process.env.SANITY_API_READ_TOKEN || undefined,
});

const documents = '*[_type == "itinerary" && _id in path("*") && defined(slug.current)]';
const photo = '{"src": asset->url, alt, position}';
const cardFields = `
  "slug": slug.current, title, category, days, "price": coalesce(price, 0),
  "destination": coalesce(destination, []), alsoListedUnder, hero,
  "cover": select(defined(cover.asset) => cover${photo})
`;
const detailFields = `
  ${cardFields}, summary, highlights[]{label, icon},
  "overview": coalesce(overview, []),
  "included": coalesce(included, []),
  "excluded": coalesce(excluded, []),
  "stages": coalesce(stages[]{
    label, name, place, "paragraphs": coalesce(paragraphs, []), meals, note, accommodationNote,
    "photo": coalesce(select(defined(photo.asset) => photo${photo}), originalPhoto),
    stay { lodge, area, description, caption, "photo": coalesce(select(defined(photo.asset) => photo${photo}), originalPhoto) }
  }, []),
  routeStops[]{name, days, targetDay, dayLabel, "coordinates": [point.lat, point.lng]}
`;

const requestOptions = { next: { revalidate: 60 } };

export const getItineraryCards = cache(async (): Promise<ItineraryCard[]> => {
  if (!client) return itineraries;
  return client.fetch<ItineraryCard[]>(
    `${documents} | order(coalesce(catalogOrder, 1000) asc, _createdAt asc){${cardFields}}`,
    {},
    requestOptions,
  );
});

export const getItineraryBySlug = cache(async (slug: string): Promise<Itinerary | null> => {
  const bundled = itineraries.find(trip => trip.slug === slug);
  const trip = client ? await client.fetch<Itinerary | null>(
    `${documents}[slug.current == $slug][0]{${detailFields}}`,
    { slug },
    requestOptions,
  ) : bundled ?? null;
  return trip && slug !== maraSlug ? withStageAccommodation(trip, bundled) : trip;
});
