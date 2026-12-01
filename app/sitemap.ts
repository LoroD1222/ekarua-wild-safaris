import type { MetadataRoute } from 'next';
import { pages, siteUrl } from './site';

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path }) => ({ url: new URL(path, siteUrl).href }));
}
