import type { MetadataRoute } from 'next';
import { tripCover, tripUrl } from '../content/itineraries';
import { getItineraryCards } from '../sanity/itineraries';
import { pageImages } from '../content/page-images';
import { siteUrl } from './site';

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const trips = await getItineraryCards();
  const entries = [
    ...Object.entries(pageImages).map(([path, image]) => ({ path, image: image.url })),
    ...trips.map(trip => ({ path: tripUrl(trip), image: tripCover(trip).src })),
  ];
  return entries.map(({ path, image }) => ({
    url: new URL(path, siteUrl).href,
    images: [new URL(image, siteUrl).href],
  }));
}
