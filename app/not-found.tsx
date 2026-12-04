import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Navigation } from '../components/navigation';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <div className="bg-[var(--espresso)]">
        <div className="stage" style={{ overflow: 'visible' }}><Navigation /></div>
      </div>
      <main id="main" tabIndex={-1} className="mx-auto grid max-w-[90rem] items-center gap-8 px-[clamp(1rem,6vw,6.25rem)] py-[clamp(2.5rem,6vw,6rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] md:gap-[clamp(2rem,5vw,4.5rem)]">
        <div>
          <p className="font-[family-name:var(--font-kaushan)] text-[clamp(2rem,4vw,3.25rem)] leading-none text-[var(--accent-strong)]">404</p>
          <h1 className="mt-3 font-[Sigmar] text-[clamp(2.75rem,6vw,5rem)] leading-[1.04]">Page not found</h1>
          <p className="mt-5 max-w-[30rem] text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.65] text-[var(--ink-body)]">
            This page may have moved. Head back to the homepage or explore our Tanzania safaris.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/" className="site-plan">
              Back to home
              <span><Image src="/figma/frame1-f03e1c299c.svg" alt="" width={16} height={16} unoptimized /></span>
            </Link>
            <Link href="/safaris" className="inline-flex min-h-[52px] items-center rounded-full border border-[var(--ink-soft)] px-5 font-semibold hover:bg-white">
              Browse safaris
            </Link>
          </div>
        </div>
        <Image src="/itinerary/tarangire-elephants.webp" alt="Two elephants beside a tree in Tarangire" width={1000} height={661}
          sizes="(max-width: 767px) 100vw, (max-width: 1440px) 46vw, 620px" className="aspect-[3/2] w-full rounded-[clamp(1.25rem,3vw,2rem)] object-cover md:aspect-[5/4]" />
      </main>
    </>
  );
}
