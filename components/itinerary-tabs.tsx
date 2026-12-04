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
    const stage = bar.closest<HTMLElement>('.single-trip');
    const targets = sections.map(([id]) => document.getElementById(id));
    const sidebar = document.querySelector<HTMLElement>('#itinerary [data-name="Sidebar (sticky)"]');
    const map = sidebar?.querySelector<HTMLElement>('.route-map');
    let frame = 0;
    function measureSidebarFit() {
      if (!sidebar) return;
      const offset = Number.parseFloat(getComputedStyle(sidebar).top);
      if (!Number.isFinite(offset)) {
        sidebar.style.removeProperty('--sidebar-space');
        sidebar.style.removeProperty('--sidebar-map-space');
        return;
      }
      const bounds = sidebar.getBoundingClientRect();
      // Sticky offsets are in the stage's coordinates while the viewport is unscaled.
      const scale = sidebar.offsetWidth ? bounds.width / sidebar.offsetWidth : 1;
      const available = Math.max(0, Math.floor((innerHeight - 12) / scale - offset));
      sidebar.style.setProperty('--sidebar-space', `${available}px`);
      if (map) {
        // The full content height includes the quote and any selected stop below the map.
        const mapSpace = available - (sidebar.scrollHeight - map.offsetHeight);
        sidebar.style.setProperty('--sidebar-map-space', `${mapSpace}px`);
      }
    }
    function measure() {
      frame = 0;
      const bounds = bar.getBoundingClientRect();
      const scale = bar.offsetHeight ? bounds.height / bar.offsetHeight : 1;
      const line = bounds.height + 16 * scale;
      const current = targets.filter(el => el && el.getBoundingClientRect().top <= line).at(-1);
      setActive(current?.id || 'overview');
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const measureLayout = () => {
      stage?.style.setProperty('--trip-nav-height', `${bar.offsetHeight}px`);
      measureSidebarFit();
      schedule();
    };
    const resize = new ResizeObserver(measureLayout);
    targets.forEach(el => { if (el) resize.observe(el); });
    resize.observe(nav);
    if (sidebar) Array.from(sidebar.children).forEach(el => resize.observe(el));
    window.addEventListener('resize', measureLayout);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('hashchange', schedule);
    measureLayout();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      sidebar?.style.removeProperty('--sidebar-space');
      sidebar?.style.removeProperty('--sidebar-map-space');
      stage?.style.removeProperty('--trip-nav-height');
      window.removeEventListener('resize', measureLayout);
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
