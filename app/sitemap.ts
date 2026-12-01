import type { MetadataRoute } from 'next';
import { tripUrl } from '../content/itineraries';
import { getItineraryCards } from '../sanity/itineraries';
import { pages, siteUrl, tripPath } from './site';

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const trips = await getItineraryCards();
  const paths = new Set([...pages.map(page => page.path).filter(path => path !== tripPath), ...trips.map(tripUrl)]);
  return Array.from(paths, path => ({ url: new URL(path, siteUrl).href }));
}
