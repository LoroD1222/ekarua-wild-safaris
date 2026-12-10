'use client';

import Image from 'next/image';
import {
  createContext, useContext, useRef, useState,
  type Dispatch, type SetStateAction, type FormEvent, type ReactNode, type RefObject,
} from 'react';

type Trip = { type: string; alsoListedUnder?: string[]; destination: string[]; days: number; price?: number };
type CollectionState = {
  active: string;
  setActive: Dispatch<SetStateAction<string>>;
  trip: Record<string, string>;
  setTrip: Dispatch<SetStateAction<Record<string, string>>>;
  draft: Record<string, string>;
  setDraft: Dispatch<SetStateAction<Record<string, string>>>;
  sort: string;
  setSort: Dispatch<SetStateAction<string>>;
};
const Context = createContext<CollectionState | undefined>(undefined);

function useCollection() {
  const collection = useContext(Context);
  if (!collection) throw new Error('Collection controls need a collection provider.');
  return collection;
}

const choices: Record<string, string[]> = {
  'Trip type': ['All trips', 'Wildlife', 'Great Migration', 'Kilimanjaro', 'Honeymoon', 'Cultural', 'Day trips', 'Southern Circuit', 'Mount Meru', 'Zanzibar'],
  Destination: [
    'All destinations', 'Serengeti', 'Ngorongoro', 'Tarangire', 'Kilimanjaro', 'Zanzibar', 'Ndutu', 'Arusha',
    'Lake Eyasi', 'Lake Manyara', 'Lake Chala', 'Longido', 'Mikumi', 'Nyerere', 'Ruaha', 'Mount Meru',
    'Maasai Mara', 'Lake Nakuru', 'Amboseli', 'Lake Natron', 'Mulala Village', 'Udzungwa', 'Dar es Salaam',
  ],
  Duration: ['Any length', '1–4 days', '5–7 days', '8+ days'],
  Budget: ['Any budget', 'Up to $3,000', '$3,001–$5,000', 'Over $5,000', 'Price on request'],
};

export function FilterCollection({ children, className, initialType = '', initialDestination = '' }: {
  children: ReactNode; className?: string; initialType?: string; initialDestination?: string;
}) {
  const safeType = choices['Trip type'].includes(initialType) ? initialType : '';
  const [active, setActive] = useState(safeType);
  const [draft, setDraft] = useState<Record<string, string>>({ 'Trip type': safeType, Destination: initialDestination });
  const [trip, setTrip] = useState<Record<string, string>>({ Destination: initialDestination });
  const [sort, setSort] = useState('Most popular');
  return <Context.Provider value={{ active, setActive, trip, setTrip, draft, setDraft, sort, setSort }}><section className={className}>{children}</section></Context.Provider>;
}

export function FilterForm({ children, className }: { children: ReactNode; className?: string }) {
  const { setTrip, setActive } = useCollection();
  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    setTrip(data);
    setActive(data['Trip type'] || '');
  }
  return <form className={className} data-name="Filter bar" onSubmit={apply}>{children}</form>;
}

export function FilterField({ name, children, additionalChoices = [] }: {
  name: string; children: ReactNode; additionalChoices?: string[];
}) {
  const { draft, setDraft } = useCollection();
  const options = new Set([...choices[name], ...additionalChoices]);
  const value = options.has(draft[name]) ? draft[name] : '';
  return (
    <label className="catalog-field" data-name={`Filter/${name}`} data-selected={Boolean(value)}>
      <span className="catalog-field-icon" aria-hidden="true">{children}</span>
      <span className="catalog-field-copy" aria-hidden="true">
        <span>{name}</span>
        <span>{value || choices[name][0]}</span>
      </span>
      <select aria-label={name} name={name} value={value} onChange={event => setDraft(previous => ({ ...previous, [name]: event.target.value }))}>
        {[...options].map((label, index) => <option key={label} value={index === 0 ? '' : label}>{label}</option>)}
      </select>
    </label>
  );
}

export function FilterTab({ category, children, className }: { category: string; children: ReactNode; className?: string }) {
  const { active, setActive, setTrip, setDraft } = useCollection();
  function selectCategory() {
    setActive(category);
    setTrip({});
    setDraft({ 'Trip type': category });
  }
  return (
    <button type="button" className={className} data-name={`Tab/${category}`} aria-pressed={active === category} onClick={selectCategory}>
      {children}
    </button>
  );
}

export function SortTrips({ reviews = false }: { reviews?: boolean }) {
  const { sort, setSort } = useCollection();
  const options = reviews ? ['Most recent', 'Highest rated'] : ['Most popular', 'Shortest first', 'Price low to high'];
  const value = options.includes(sort) ? sort : options[0];
  return (
    <label className="catalog-sort">
      <span>Sort by:</span>
      <span className="catalog-sort-value" aria-hidden="true">{value}</span>
      <Image src="/figma/catalog-sort-chevron.svg" alt="" width={14} height={14} unoptimized />
      <select aria-label="Sort by:" value={value} onChange={event => setSort(event.target.value)}>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function matches(item: Trip, active: string, filters: Record<string, string>) {
  if (active && active !== item.type && !item.alsoListedUnder?.includes(active)) return false;
  if (filters.Destination && !item.destination.includes(filters.Destination)) return false;
  if (filters.Duration === '1–4 days' && item.days > 4) return false;
  if (filters.Duration === '5–7 days' && (item.days < 5 || item.days > 7)) return false;
  if (filters.Duration === '8+ days' && item.days < 8) return false;
  const price = item.price;
  switch (filters.Budget) {
    case 'Up to $3,000': return price !== undefined && price <= 3000;
    case '$3,001–$5,000': return price !== undefined && price > 3000 && price <= 5000;
    case 'Over $5,000': return price !== undefined && price > 5000;
    case 'Price on request': return price === undefined;
    default: return true;
  }
}

type ResultsProps = { cards: { details: Trip; content: ReactNode }[]; countClass: string };

export function CatalogResults({ cards, countClass }: ResultsProps) {
  const { active, trip, sort, setTrip, setDraft, setActive } = useCollection();
  const resultCount = useRef<HTMLParagraphElement>(null);
  const visible = cards.filter(card => matches(card.details, active, trip));
  if (sort === 'Shortest first') visible.sort((a, b) => a.details.days - b.details.days);
  if (sort === 'Price low to high') visible.sort((a, b) => (a.details.price ?? Infinity) - (b.details.price ?? Infinity));
  function clearFilters() {
    setActive('');
    setTrip({});
    setDraft({});
    resultCount.current?.focus({ preventScroll: true });
  }
  return (
    <>
      <div className="flex w-full flex-wrap items-center justify-between gap-3">
        <p ref={resultCount} tabIndex={-1} className={countClass} role="status">Showing {visible.length} {visible.length === 1 ? 'itinerary' : 'itineraries'}</p>
        {(active || Object.values(trip).some(Boolean)) && <button className="catalog-reset min-h-11 text-sm underline" type="button" onClick={clearFilters}>Clear filters</button>}
      </div>
      <PagedResults key={JSON.stringify([active, trip, sort])} visible={visible} resultCount={resultCount} />
    </>
  );
}

function PagedResults({ visible, resultCount }: {
  visible: ResultsProps['cards']; resultCount: RefObject<HTMLParagraphElement | null>;
}) {
  const [page, setPage] = useState(1);
  return (
    <>
      {visible.length ? (
        <div className="catalog-grid">
          {visible.slice((page - 1) * 9, page * 9).map((card, index) => <div key={`${page}-${index}`} className="contents">{card.content}</div>)}
        </div>
      ) : <p>There are no itineraries for these filters.</p>}
      {visible.length > 9 && <nav aria-label="Itinerary pages" className="flex w-full flex-wrap justify-center gap-2">
        {Array.from({ length: Math.ceil(visible.length / 9) }, (_, i) => i + 1).map(number => (
          <button key={number} type="button" aria-label={'Page ' + number} aria-current={page === number ? 'page' : undefined}
            className={'catalog-page inline-grid size-11 place-items-center rounded-full font-[Sigmar] ' + (page === number ? 'bg-[#fe8e01]' : 'bg-white')}
            onClick={() => { setPage(number); resultCount.current?.focus({ preventScroll: true }); resultCount.current?.scrollIntoView({ block: 'start' }); }}>
            {number}
          </button>
        ))}
      </nav>}
    </>
  );
}

export function ReviewResults({ cards, moreClass }: {
  cards: { categories: string[]; rating: number; content: ReactNode }[];
  moreClass: string;
}) {
  const { active, sort } = useCollection();
  const visible = cards.filter(card => !active || card.categories.includes(active));
  if (sort === 'Highest rated') visible.sort((a, b) => b.rating - a.rating);
  return (
    <>
      {visible.length ? <div className="catalog-grid">
        {visible.map(card => <div key={cards.indexOf(card)} className="contents">{card.content}</div>)}
      </div> : <p>There are no guest stories in this category.</p>}
      <a className={moreClass} href="https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html">Load more reviews</a>
    </>
  );
}

export function FeaturedTrip({ category, children }: { category: string; children: ReactNode }) {
  const { active } = useCollection();
  return <div className="contents" hidden={Boolean(active && active !== category)}>{children}</div>;
}
