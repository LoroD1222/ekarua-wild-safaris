'use client';

import { useEffect } from 'react';

const revealTargets = [
  '.home-about-band section > :first-child',
  '.home-about-band [data-name^="Card/Why"]',
].join(', ');

export function HomeMotion() {
  useEffect(() => {
    const page = document.querySelector('.home > main');
    const hero = page?.querySelector<HTMLElement>('.home-hero');
    if (!hero || !page) return;

    const settleHero = () => { hero.dataset.heroSettled = ''; };
    function settleKeyboardFocus(event: FocusEvent) {
      if (event.target instanceof Element && event.target.matches(':focus-visible')) settleHero();
    }
    function removeHeroListeners() {
      hero?.removeEventListener('focusin', settleKeyboardFocus);
      hero?.removeEventListener('click', settleHero);
    }
    if (hero.querySelector(':focus-visible')) settleHero();
    hero.addEventListener('focusin', settleKeyboardFocus);
    // Let a pointer click land before moving the hero controls to their final position.
    hero.addEventListener('click', settleHero, { once: true });

    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motion.matches) settleHero();
    if (!motion.matches || !('IntersectionObserver' in window)) {
      return removeHeroListeners;
    }

    const experiences = page.querySelector<HTMLElement>('#experiences');
    const experienceViewport = experiences?.querySelector('.carousel-viewport');
    const reveals = new Map<Element, HTMLElement>(
      Array.from(page.querySelectorAll<HTMLElement>(revealTargets), element => [element, element]),
    );
    // Wait for the cards to enter the viewport before revealing the entire section.
    if (experiences) reveals.set(experienceViewport ?? experiences, experiences);
    const observer = new IntersectionObserver(entries => {
      const siblingCounts = new Map<Element, number>();
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        const element = reveals.get(target);
        const threshold = element === experiences ? .05 : .15;
        if (!element?.parentElement || !isIntersecting || intersectionRatio < threshold ||
            element.dataset.scrollReveal !== 'pending') continue;
        const index = siblingCounts.get(element.parentElement) ?? 0;
        siblingCounts.set(element.parentElement, index + 1);
        element.style.setProperty('--reveal-delay', `${Math.min(index, 2) * 140}ms`);
        element.dataset.scrollReveal = 'entered';
        observer.unobserve(target);
      }
    }, { rootMargin: '0px 0px -40px 0px', threshold: [.05, .15] });

    function revealFocused(event: Event) {
      const target = event.target instanceof Element && event.target.closest<HTMLElement>('[data-scroll-reveal]');
      if (target) {
        target.dataset.scrollReveal = 'settled';
        observer.unobserve(target === experiences ? experienceViewport ?? target : target);
      }
    }

    function revealWithoutMotion() {
      if (motion.matches) return;
      for (const element of reveals.values()) element.dataset.scrollReveal = 'settled';
      observer.disconnect();
      settleHero();
    }

    for (const [trigger, element] of reveals) {
      if (element.matches(':focus-within')) continue;
      element.dataset.scrollReveal = 'pending';
      observer.observe(trigger);
    }
    page.addEventListener('focusin', revealFocused);
    motion.addEventListener('change', revealWithoutMotion);
    return () => {
      observer.disconnect();
      removeHeroListeners();
      page.removeEventListener('focusin', revealFocused);
      motion.removeEventListener('change', revealWithoutMotion);
      for (const element of reveals.values()) {
        delete element.dataset.scrollReveal;
        element.style.removeProperty('--reveal-delay');
      }
    };
  }, []);

  return null;
}
