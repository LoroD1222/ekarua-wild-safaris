'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { plannerPath } from '../app/site';

const arrow = '/figma/frame1-f03e1c299c.svg';

const routes = {
  Home: '/',
  Safaris: '/safaris',
  Zanzibar: '/zanzibar',
  Kilimanjaro: '/climbing',
  Destinations: '/#destinations',
  Reviews: '/reviews',
  About: '/about',
  Contact: '/#contact',
} as const;

type Destination = keyof typeof routes;
const mobileDestinations = Object.keys(routes) as Destination[];

export function Navigation() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const safarisMenu = useRef<HTMLDetailsElement>(null);

  function close() {
    if (menu.current) menu.current.open = false;
    if (safarisMenu.current) safarisMenu.current.open = false;
  }

  useEffect(() => {
    const element = header.current;
    if (!element) return;
    element.setAttribute('data-ready', 'true');

    function dismiss(event: KeyboardEvent) {
      if (event.key !== 'Escape' || (event.target instanceof Element && event.target.closest('dialog[open]'))) return;
      const disclosure = [menu.current, safarisMenu.current].find(item => item?.open && item.offsetWidth > 0);
      if (disclosure) {
        disclosure.open = false;
        disclosure.querySelector('summary')?.focus();
      }
    }
    function outside(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element) || target.closest('dialog')) return;
      for (const disclosure of [menu.current, safarisMenu.current]) {
        if (disclosure?.open && !disclosure.contains(target)) disclosure.open = false;
      }
    }
    document.addEventListener('keydown', dismiss);
    document.addEventListener('click', outside);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('click', outside);
    };
  }, []);

  function navLink(destination: Destination, label: string = destination) {
    const href = routes[destination];
    const current = pathname === href || (destination === 'Safaris' && pathname.startsWith('/safaris/'));
    return <Link key={href} href={href} aria-current={current ? 'page' : undefined} onClick={close}>{label}</Link>;
  }

  return (
    <header ref={header} className="site-header">
      <Link className="site-logo" href="/" aria-label="Ekarua Wild Safaris home" onClick={close}>
        <Image src="/figma/ekarua-header-logo.webp" width={196} height={110} alt="Ekarua Wild Safaris" loading="eager" unoptimized />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navLink('Home')}
        <details className="safaris-menu" ref={safarisMenu}>
          <summary>Safaris</summary>
          <div>
            {navLink('Safaris', 'All safaris')}
            {navLink('Kilimanjaro')}
            {navLink('Destinations')}
            {navLink('About')}
          </div>
        </details>
        {navLink('Zanzibar')}
        {navLink('Reviews')}
        {navLink('Contact')}
      </nav>
      <div className="site-header-actions">
        <Link className="site-plan" href={plannerPath}>
          Plan Your Trip <span><Image src={arrow} width={16} height={16} alt="" unoptimized /></span>
        </Link>
      </div>
      <details className="mobile-menu" ref={menu}>
        <summary>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M3 6h18" />
            <path d="M3 12h18" />
            <path d="M3 18h18" />
          </svg>
          <span className="sr-only">Menu</span>
        </summary>
        <nav aria-label="Mobile navigation">
          <div className="mobile-menu-links">{mobileDestinations.map(destination => navLink(destination))}</div>
          <Link className="mobile-plan" href={plannerPath} onClick={close}>Plan Your Trip</Link>
        </nav>
      </details>
    </header>
  );
}
