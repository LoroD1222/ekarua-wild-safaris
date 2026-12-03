'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

const noop: (first: number, last: number, total: number) => void = () => {};
const Progress = createContext({ first: 1, last: 3, total: 6, update: noop });

export function Carousel({ children, className, id }: { children: ReactNode; className: string; id: string }) {
  const [state, setState] = useState({ first: 1, last: 3, total: 6 });
  const update = useCallback((first: number, last: number, total: number) => {
    setState(previous => previous.first === first && previous.last === last && previous.total === total ? previous : { first, last, total });
  }, []);
  return (
    <Progress.Provider value={{ ...state, update }}>
      <section className={className} id={id} aria-label="Safari experiences" data-name="Section/Experiences">{children}</section>
    </Progress.Provider>
  );
}

export function CarouselDirection({ direction, className, children }: {
  direction: -1 | 1; className: string; children: ReactNode;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const [disabled, setDisabled] = useState(false);
  useEffect(() => {
    const viewport = button.current?.closest('section')?.querySelector<HTMLElement>('.carousel-viewport');
    if (!viewport) return;
    const measure = () => setDisabled(viewport.scrollWidth <= viewport.clientWidth + 2);
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    const mutation = new MutationObserver(measure);
    mutation.observe(viewport, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    return () => { observer.disconnect(); mutation.disconnect(); };
  }, []);
  return (
    <button ref={button} disabled={disabled} type="button" className={className} aria-label={direction === 1 ? 'Next slide' : 'Previous slide'} onClick={event => {
      const viewport = event.currentTarget.closest('section')?.querySelector<HTMLElement>('.carousel-viewport');
      const card = viewport?.querySelector<HTMLAnchorElement>('a:not([hidden], [hidden] a)');
      if (!viewport || !card) return;
      const step = card.offsetWidth + 24;
      const limit = viewport.scrollWidth - viewport.clientWidth;
      if (limit < 2) return;
      const next = viewport.scrollLeft + step * direction;
      const left = direction > 0 && viewport.scrollLeft >= limit - 2 ? 0 : direction < 0 && viewport.scrollLeft <= 2 ? limit : next;
      viewport.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }}>{children}</button>
  );
}

export function CarouselViewport({ className, children }: { className: string; children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  const { update } = useContext(Progress);

  useEffect(() => {
    const panel = viewport.current;
    if (!panel) return;
    const measure = () => {
      const slides = Array.from(panel.querySelectorAll('a')).filter(card => card.getClientRects().length);
      if (!slides.length) return;
      const bounds = panel.getBoundingClientRect();
      const visible = slides.map((slide, index) => {
        const rect = slide.getBoundingClientRect();
        return Math.min(rect.right, bounds.right) - Math.max(rect.left, bounds.left) >= rect.width / 2 ? index + 1 : 0;
      }).filter(Boolean);
      update(visible[0] ?? 1, visible.at(-1) ?? 1, slides.length);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    const mutation = new MutationObserver(() => {
      panel.scrollTo({ left: 0, behavior: 'instant' });
      measure();
    });
    mutation.observe(panel, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    panel.addEventListener('scroll', measure, { passive: true });
    return () => {
      panel.removeEventListener('scroll', measure);
      observer.disconnect();
      mutation.disconnect();
    };
  }, [update]);

  return <div ref={viewport} className={className + ' carousel-viewport'}>{children}</div>;
}

export function CarouselProgress() {
  const { first, last, total } = useContext(Progress);
  const format = (value: number) => String(value).padStart(2, '0');
  const visibleCount = last - first + 1;
  const progress = (first - 1) / Math.max(1, total - visibleCount) * 100;

  return (
    <>
      <div className="relative h-1 flex-1 overflow-hidden rounded bg-[#2a1d13]/12" aria-hidden="true">
        <div
          className="absolute h-full w-[min(200px,22%)] rounded bg-[#fe8e01]"
          style={{ left: `${progress}%`, translate: `-${progress}%` }}
        />
      </div>
      <p className="shrink-0 text-sm font-semibold text-[#6f6054]" aria-live="polite">{format(first)} – {format(last)} / {format(total)}</p>
    </>
  );
}
