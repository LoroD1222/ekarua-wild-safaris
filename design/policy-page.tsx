import type { ReactNode } from 'react';
import { Navigation } from '../components/navigation';

export function PolicyPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="stage policy-page">
      <div className="bg-[var(--espresso)]">
        <Navigation logo="/figma/image34-8e54cf5cab.webp" chevron="/figma/frame-99a7e2e4ed.svg" arrow="/figma/frame1-f03e1c299c.svg" />
      </div>
      <main id="main" className="mx-auto w-full max-w-[62rem] px-[clamp(1rem,5vw,4rem)] py-[clamp(2.5rem,7vw,6rem)]">
        <h1 className="mb-8 font-[Sigmar] text-[clamp(2rem,5vw,3.5rem)] leading-[1.05]">{title}</h1>
        <div className="space-y-4 leading-[1.8] text-[var(--ink-body)]">{children}</div>
      </main>
    </div>
  );
}
