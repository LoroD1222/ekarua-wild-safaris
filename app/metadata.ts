import type { Metadata } from 'next';
import { name, pages, siteUrl } from './site';

export function pageMetadata(path: string, image?: string): Metadata {
  const page = pages.find(page => page.path === path);
  if (!page) throw new Error(`Missing metadata for ${path}`);
  const { title, description } = page;
  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: { canonical: new URL(path, siteUrl).href },
    openGraph: { title: `${title} | ${name}`, description, url: path, siteName: name, type: 'website', images: image ? [image] : undefined },
    twitter: { card: 'summary_large_image', title, description, images: image ? [image] : undefined },
  };
}
