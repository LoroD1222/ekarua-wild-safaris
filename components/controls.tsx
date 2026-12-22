'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { compactMapQuery, revealItineraryDay, selectItineraryStop } from './itinerary-route';

const routeFinder = {
  'Best scenery': 'lemosho',
  'Best summit chances': 'northern-circuit',
  'Experienced hikers': 'umbwe',
  'First climb': 'machame',
  'On a budget': 'marangu',
  'Rainy season': 'rongai',
} as const;

export function Finder({ choice, children, className }: { choice: keyof typeof routeFinder; children: ReactNode; className?: string }) {
  return <a href={`#${routeFinder[choice]}`} className={className}>{children}</a>;
}

export function ExpandDays({ children, className }: { children?: ReactNode; className?: string }) {
  const button = useRef<HTMLButtonElement>(null);
  const [allOpen, setAllOpen] = useState(true);

  useEffect(() => {
    const timeline = document.getElementById('trip-timeline');
    if (!timeline) return;
    const update = () => setAllOpen(!timeline.querySelector('details.trip-day:not([open])'));
    update();
    timeline.addEventListener('toggle', update, true);
    return () => timeline.removeEventListener('toggle', update, true);
  }, []);

  function toggleDays() {
    const days = button.current?.closest('section')?.querySelectorAll<HTMLDetailsElement>('details.trip-day');
    if (!days?.length) return;
    const expand = Array.from(days).some(day => !day.open);
    days.forEach(day => { day.open = expand; });
    setAllOpen(expand);
  }

  return <button ref={button} type="button" className={className} aria-controls="trip-timeline" onClick={toggleDays}>
    <span>{allOpen ? 'Collapse all days' : 'Expand all days'}</span>{children}
  </button>;
}

export function ItineraryStop({ day, children, className, label }: {
  day: number; children: ReactNode; className: string; label: string;
}) {
  return (
    <a href={`#trip-day-${day}`} className={className} title={label} onClick={event => {
      if (!window.matchMedia(compactMapQuery).matches) {
        revealItineraryDay(day, label);
        return;
      }
      event.preventDefault();
      selectItineraryStop(day, label);
      const map = event.currentTarget.closest('[data-name="Route map card"]')?.querySelector('.route-map');
      const navBottom = document.querySelector('.trip-nav')?.getBoundingClientRect().bottom ?? 0;
      if (map && map.getBoundingClientRect().bottom < navBottom + 140) map.scrollIntoView({ block: 'start' });
    }}>{children}<span className="sr-only">, day {day}</span></a>
  );
}
