'use client';

import { useEffect } from 'react';

const revealTargets = [
  '#experiences > :first-child > *',
  '#experiences [data-name^="Card/Experience"]',
  '#experiences [data-name="Slider controls"]',
  '.home-about-band section > :first-child',
  '.home-about-band [data-name^="Card/Why"]',
].join(', ');

export function HomeMotion() {
  useEffect(() => {
    const page = document.querySelector('.home > main');
    const hero = page?.querySelector<HTMLElement>('.home-hero');
    if (!hero || !page) return;

    const settleHero = () => { hero.dataset.heroSettled = ''; };
    if (hero.matches(':focus-within')) settleHero();
    hero.addEventListener('focusin', settleHero, { once: true });

    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motion.matches) settleHero();
    if (!motion.matches || !('IntersectionObserver' in window)) {
      return () => hero.removeEventListener('focusin', settleHero);
    }

    const targets = page.querySelectorAll<HTMLElement>(revealTargets);
    const revealThreshold = .15;
    const observer = new IntersectionObserver(entries => {
      const siblingCounts = new Map<Element, number>();
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (!(target instanceof HTMLElement) || !isIntersecting || intersectionRatio < revealThreshold || !target.parentElement ||
            target.dataset.scrollReveal !== 'pending') continue;
        const index = siblingCounts.get(target.parentElement) ?? 0;
        siblingCounts.set(target.parentElement, index + 1);
        target.style.setProperty('--reveal-delay', `${Math.min(index, 2) * 140}ms`);
        target.dataset.scrollReveal = 'entered';
        observer.unobserve(target);
      }
    }, { rootMargin: '0px 0px -40px 0px', threshold: revealThreshold });

    function revealFocused(event: Event) {
      const target = event.target instanceof Element && event.target.closest<HTMLElement>('[data-scroll-reveal]');
      if (target) {
        target.dataset.scrollReveal = 'settled';
        observer.unobserve(target);
      }
    }

    function revealWithoutMotion() {
      if (motion.matches) return;
      for (const target of targets) target.dataset.scrollReveal = 'settled';
      observer.disconnect();
      settleHero();
    }

    for (const target of targets) {
      if (target.matches(':focus-within')) continue;
      target.dataset.scrollReveal = 'pending';
      observer.observe(target);
    }
    page.addEventListener('focusin', revealFocused);
    motion.addEventListener('change', revealWithoutMotion);
    return () => {
      observer.disconnect();
      hero.removeEventListener('focusin', settleHero);
      page.removeEventListener('focusin', revealFocused);
      motion.removeEventListener('change', revealWithoutMotion);
      for (const target of targets) {
        delete target.dataset.scrollReveal;
        target.style.removeProperty('--reveal-delay');
      }
    };
  }, []);

  return null;
}
