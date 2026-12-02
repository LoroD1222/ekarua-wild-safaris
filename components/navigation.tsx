'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { plannerPath, tripPath } from '../app/site';

const safariMenu = [
  ['Great Migration', tripPath, '7 days · from $3,800'],
  ['Wildlife Safaris', '/safaris?type=Wildlife', 'Serengeti, Ngorongoro & more'],
  ['Honeymoon Safaris', '/safaris?type=Honeymoon', 'Safari + Zanzibar beach'],
  ['Cultural Tours', '/safaris?type=Cultural', 'Meet local communities'],
  ['Southern Circuit', '/safaris?type=Southern+Circuit', 'Nyerere National Park'],
] as const;

const mountainMenu = [
  ['Kilimanjaro Routes', '/climbing#kilimanjaro-routes', 'Compare trekking routes'],
  ['Mount Meru', '/climbing#mount-meru', 'Explore Tanzania’s second-highest peak'],
] as const;

const links = [
  ['Destinations', '/#destinations'], ['Day Trips', '/safaris?type=Day+trips'],
  ['Zanzibar', '/zanzibar'], ['Reviews', '/reviews'], ['Contact', '/#contact'],
] as const;

export function Navigation({ logo, arrow, chevron }: {
  logo: string; arrow: string; chevron: string;
}) {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);

  function close() {
    header.current?.querySelectorAll<HTMLDetailsElement>('details[open]').forEach(disclosure => { disclosure.open = false; });
  }

  useEffect(() => {
    const element = header.current;
    if (!element) return;
    element.setAttribute('data-ready', 'true');

    function dismiss(event: KeyboardEvent) {
      if (event.key !== 'Escape' || (event.target instanceof Element && event.target.closest('dialog[open]'))) return;
      const disclosure = element?.querySelector<HTMLDetailsElement>('.safari-menu[open], .mountain-menu[open]') ?? menu.current;
      if (!disclosure?.open) return;
      disclosure.open = false;
      disclosure.querySelector('summary')?.focus();
    }
    function outside(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element) || target.closest('dialog')) return;
      element?.querySelectorAll<HTMLDetailsElement>('details[open]').forEach(disclosure => {
        if (!disclosure.contains(target)) disclosure.open = false;
      });
    }
    document.addEventListener('keydown', dismiss);
    document.addEventListener('click', outside);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('click', outside);
    };
  }, []);

  function dropdown(label: string, className: string, active: boolean, items: readonly (readonly [string, string, string])[]) {
    const safaris = className === 'safari-menu';
    return (
      <details className={className}>
        <summary aria-current={active ? 'page' : undefined}>
          {label}<Image src={chevron} width={12} height={12} alt="" unoptimized />
        </summary>
        <div className="safari-options">
          <div className="safari-options-links">
            {items.map(([title, href, description], index) => (
              <Link key={href} href={href} onClick={close} className={safaris && index === 0 ? 'nav-featured' : undefined} aria-label={title}>
                <strong>{title}</strong>
                <span>{description}</span>
              </Link>
            ))}
            <Link className="nav-more" href={safaris ? '/safaris' : '/climbing'} onClick={close}>
              {safaris ? 'View all safaris' : 'View all climbs'} <Image src={arrow} width={18} height={18} alt="" unoptimized />
            </Link>
          </div>
        </div>
      </details>
    );
  }

  const navigation = (
    <>
      <Link href="/" aria-current={pathname === '/' ? 'page' : undefined} onClick={close}>Home</Link>
      {dropdown('Safaris', 'safari-menu', pathname.startsWith('/safaris'), safariMenu)}
      {dropdown('Kilimanjaro', 'mountain-menu', pathname === '/climbing', mountainMenu)}
      {links.map(([label, href]) => (
        <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} onClick={close}>{label}</Link>
      ))}
    </>
  );

  return (
    <header ref={header} className="site-header">
      <Link className="site-logo" href="/" aria-label="Ekarua Wild Safaris home" onClick={close}>
        <Image src={logo} width={196} height={109} alt="Ekarua Wild Safaris" sizes="196px" loading="eager" />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">{navigation}</nav>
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
          <div className="mobile-menu-links">{navigation}</div>
          <Link className="mobile-plan" href={plannerPath} onClick={close}>Plan Your Trip</Link>
        </nav>
      </details>
    </header>
  );
}
