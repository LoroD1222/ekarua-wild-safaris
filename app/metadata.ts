import type { Metadata } from 'next';
import { name, pages, siteUrl } from './site';

import { pageImages } from '../content/page-images';

export function pageMetadata(path: keyof typeof pageImages): Metadata {
  const images = [pageImages[path]];
  const page = pages.find(page => page.path === path);
  if (!page) throw new Error(`Missing metadata for ${path}`);
  const { title, description } = page;
  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: { canonical: new URL(path, siteUrl).href },
    openGraph: { title: `${title} | ${name}`, description, url: path, siteName: name, type: 'website', images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
