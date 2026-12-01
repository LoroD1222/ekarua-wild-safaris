import type { MetadataRoute } from 'next';
import { itineraries, tripUrl } from '../content/itineraries';
import { pages, siteUrl } from './site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set([...pages.map(page => page.path), ...itineraries.map(tripUrl)]);
  return Array.from(paths, path => ({ url: new URL(path, siteUrl).href }));
}
