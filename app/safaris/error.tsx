'use client';

import Link from 'next/link';
import { Navigation } from '../../components/navigation';
import { plannerPath } from '../site';

export default function ItineraryError() {
  return (
    <>
      <div className="bg-[var(--espresso)]"><div className="stage"><Navigation /></div></div>
      <main id="main" className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="font-[Sigmar] text-3xl">We couldn’t load the safari details</h1>
        <p className="my-4">Try again, or contact our team to plan your trip.</p>
        <div className="flex flex-wrap items-center gap-6">
          <button type="button" onClick={() => window.location.reload()} className="rounded-full bg-[var(--orange)] px-5 py-3 font-semibold text-[var(--ink)]">Try again</button>
          <Link href={plannerPath} className="underline">Plan your trip</Link>
        </div>
      </main>
    </>
  );
}
