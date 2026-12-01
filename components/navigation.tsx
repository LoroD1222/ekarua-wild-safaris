'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SharePage } from './share-page';

const safariMenu = [
  ['Safari itineraries', '/safaris'],
  ['Wildlife safaris', '/safaris?type=Wildlife'],
  ['Great Migration', '/safaris?type=Great+Migration'],
  ['Kilimanjaro & Mount Meru', '/climbing'],
  ['Day trips', '/safaris?type=Day+trips'],
  ['Destinations', '/#destinations'],
  ['About us', '/about'],
];

export function Navigation({ logo, arrow, chevron, tracking }: {
  logo: string; arrow: string; chevron: string; tracking: boolean;
}) {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const safaris = useRef<HTMLDetailsElement>(null);
  const mobileSafaris = useRef<HTMLDetailsElement>(null);
  const links = [
    ['Zanzibar', '/zanzibar'], ...(tracking ? [['Climbing', '/climbing']] : []),
    ['Reviews', '/reviews'], ['Contact', '/#contact'],
  ];
  const close = () => {
    if (menu.current) menu.current.open = false;
    if (safaris.current) safaris.current.open = false;
    if (mobileSafaris.current) mobileSafaris.current.open = false;
  };

  useEffect(() => {
    header.current?.setAttribute('data-ready', 'true');
    function dismiss(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (mobileSafaris.current?.open) {
        mobileSafaris.current.open = false;
        mobileSafaris.current.querySelector('summary')?.focus();
      } else if (safaris.current?.open) {
        safaris.current.open = false;
        safaris.current.querySelector('summary')?.focus();
      } else if (menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector('summary')?.focus();
      }
    }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !menu.current?.contains(event.target) && !safaris.current?.contains(event.target)) close();
    }
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', outside);
    };
  }, []);

  const navigation = (mobile: boolean) => (
    <>
      <Link href="/" aria-current={pathname === '/' ? 'page' : undefined} onClick={close}>Home</Link>
      <details className="safari-menu" ref={mobile ? mobileSafaris : safaris}>
        <summary aria-current={pathname.startsWith('/safaris') ? 'page' : undefined}>
          Safaris <Image src={chevron} width={12} height={12} alt="" unoptimized />
        </summary>
        <div className="safari-options">
          {safariMenu.map(([label, href]) => <Link key={label} href={href} onClick={close}>{label}</Link>)}
        </div>
      </details>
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
      <nav className="desktop-nav" aria-label="Main navigation">{navigation(false)}</nav>
      <div className="site-header-actions">
        <SharePage />
        <Link className="site-plan" href="/#contact">
          Plan Your Trip <span><Image src={arrow} width={16} height={16} alt="" unoptimized /></span>
        </Link>
      </div>
      <details className="mobile-menu" ref={menu}>
        <summary>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="sr-only">Menu</span>
        </summary>
        <nav aria-label="Mobile navigation">{navigation(true)}</nav>
      </details>
    </header>
  );
}
