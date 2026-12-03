'use client';

import { useEffect, useRef, useState } from 'react';

const sections = [
  ['overview', 'Overview', '143:247'],
  ['itinerary', 'Itinerary', '143:249'],
  ['included', "What's included", '143:251'],
  ['guest-reviews', 'Reviews', '143:253'],
  ['faq', 'FAQ', '143:255'],
] as const;

export function ItineraryTabs({ hasItinerary }: { hasItinerary: boolean }) {
  const tabs = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string>('overview');
  useEffect(() => {
    const nav = tabs.current?.closest('nav');
    if (!nav) return;
    const bar = nav;
    const targets = sections.map(([id]) => document.getElementById(id));
    const mapCard = document.querySelector<HTMLElement>('#itinerary [data-name="Route map card"]');
    let frame = 0;
    function measureMapFit() {
      if (!mapCard) return;
      const offset = Number.parseFloat(getComputedStyle(mapCard).getPropertyValue('--sidebar-sticky-top'));
      const bounds = mapCard.getBoundingClientRect();
      // The desktop stage scales the sticky offset with the map card.
      const scale = mapCard.offsetWidth ? bounds.width / mapCard.offsetWidth : 1;
      mapCard.toggleAttribute('data-sticky-fit', Number.isFinite(offset) && bounds.height + offset * scale + 12 <= innerHeight);
    }
    function measure() {
      frame = 0;
      const sticky = getComputedStyle(bar).position === 'sticky';
      const line = (sticky ? bar.getBoundingClientRect().height : 0) + 36;
      const current = targets.filter(el => el && el.getBoundingClientRect().top <= Math.max(line, parseFloat(getComputedStyle(el).scrollMarginTop) + 4 || 0)).at(-1);
      setActive(current?.id || 'overview');
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const resize = new ResizeObserver(() => { measureMapFit(); schedule(); });
    targets.forEach(el => { if (el) resize.observe(el); });
    resize.observe(nav);
    if (mapCard) resize.observe(mapCard);
    window.addEventListener('resize', measureMapFit);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('hashchange', schedule);
    measureMapFit();
    measure();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      mapCard?.removeAttribute('data-sticky-fit');
      window.removeEventListener('resize', measureMapFit);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, [hasItinerary]);
  return <div ref={tabs} className="trip-nav-tabs flex shrink-0 items-start gap-1" data-node-id="143:245">
    {sections.filter(([id]) => hasItinerary || id !== 'itinerary').map(([id, label, node]) => <a key={id} href={'#' + id}
      data-name={'Anchor/' + label} aria-current={active === id ? 'location' : undefined}
      className={'flex shrink-0 items-center rounded-full px-[22px] py-[14px] ' + (active === id ? 'bg-[#2a1d13] text-[#f9f3e8]' : 'text-[#2a1d13]')}>
      <p data-node-id={node} className={'whitespace-nowrap text-[0.9375rem] leading-normal ' + (active === id ? 'font-semibold' : 'font-medium')}>{label}</p>
    </a>)}
  </div>;
}
