import { plannerPath } from '../app/site';
import { CarouselDirection, CarouselViewport } from '../components/carousel';
import { FeaturedTrip, FilterCollection, FilterTab } from '../components/catalog';
import Image from 'next/image';
import { isZanzibarTrip, tripCover, tripDuration, tripPrice, tripUrl, type ItineraryCard } from '../content/itineraries';
import { getItineraryCards } from '../sanity/itineraries';

const categoryOrder = ['Family safari', 'Honeymoon safari', 'Great Migration', 'Zanzibar'];

const featured: { slug: string; category: string; alsoFeaturedUnder?: string[] }[] = [
  { slug: '7-days-private-northern-serengeti-migration-safari', category: 'Great Migration' },
  { slug: '7-days-private-luxury-tanzania-premier-parks', category: 'Wildlife', alsoFeaturedUnder: ['Honeymoon safari'] },
  { slug: '12-days-northern-tanzania-safari-and-zanzibar', category: 'Zanzibar', alsoFeaturedUnder: ['Honeymoon safari'] },
  { slug: '3-days-ndutu-wildebeest-calving-safari', category: 'Great Migration' },
  { slug: '5-days-private-great-migration-and-ngorongoro-safari', category: 'Great Migration' },
  { slug: '4-days-affordable-northern-circuit-wonders', category: 'Wildlife' },
  { slug: '10-days-tanzania-luxury-family-safari', category: 'Family safari' },
  { slug: '11-days-zanzibar-and-southern-national-parks', category: 'Zanzibar' },
  { slug: '4-days-beach-to-bush-luxury-fly-in-safari', category: 'Zanzibar' },
  { slug: '7-days-group-safari-lake-eyasi-and-mulala', category: 'Cultural' },
  { slug: '10-days-tanzania-wildlife-and-cultural-experience', category: 'Cultural' },
];

function PopularTripCard({ trip, category }: { trip: ItineraryCard; category: string }) {
  const route = trip.destination.slice(0, 3);
  const cover = tripCover(trip);
  const price = trip.price;
  return (
    <a href={tripUrl(trip)} data-name={`Card/Trip – ${category}`}
      className="relative flex h-full min-w-0 flex-col items-start overflow-clip rounded-[32px] border border-[#2a1d13]/6 bg-white px-3 pt-3 pb-6 shadow-[0px_20px_44px_-10px_rgba(42,29,19,0.08)]">
      <div data-name="Photo" className="relative flex h-[280px] w-full shrink-0 items-start overflow-clip rounded-[24px] p-[14px]">
        <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 600px) 92vw, (max-width: 1000px) 48vw, 400px"
          className="pointer-events-none object-cover" style={{ objectPosition: cover.position }} />
        <div data-name="Days chip" className="relative flex items-center gap-1.5 rounded-full border border-white/50 bg-white/25 px-3 py-[7px] text-[0.8125rem] font-semibold text-white backdrop-blur-[6px]">
          <Image src="/figma/frame2-d141db1255.svg" alt="" width={14} height={14} unoptimized />
          {tripDuration(trip)}
        </div>
      </div>
      <div data-name="Body" className="flex min-h-0 w-full flex-1 flex-col gap-4 px-[14px] pt-[22px]">
        <div>
          <p className="mb-[-2px] font-['Kaushan_Script'] text-[1.625rem] leading-[1.2] text-[var(--accent-heading)]">{category}</p>
          <h3 className="font-[Sigmar] text-[1.5rem] leading-[1.15] text-[var(--ink)] [overflow-wrap:anywhere]">{trip.title}</h3>
        </div>
        <div data-name="Spacer" className="flex-1" />
        <div data-name="Route" className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] font-medium text-[var(--ink-body)]">
          {route.map((stop, index) => (
            <span key={stop} className="inline-flex items-center gap-1.5">
              {index > 0 && <span aria-hidden="true" className="w-4 border-t-2 border-dotted border-[var(--orange)]" />}
              <span aria-hidden="true" className={`size-[9px] rounded-full border-2 border-[var(--orange)] ${index === route.length - 1 ? 'bg-[var(--orange)]' : ''}`} />
              {stop}
            </span>
          ))}
        </div>
        <div data-name="Price row" className="flex min-h-[64px] items-center justify-between gap-2 border-t border-dashed border-[#2a1d13]/15 pt-3">
          {price ? (
            <div>
              <p className="text-xs text-[var(--ink-soft)]">From</p>
              <p className="flex items-baseline gap-1.5"><span className="font-[Sigmar] text-[1.75rem]">${price.toLocaleString('en-US')}</span><span className="text-xs text-[var(--ink-soft)]">pp</span></p>
            </div>
          ) : <p className="font-semibold">{tripPrice(trip)}</p>}
          <span data-name="Open" className="grid size-12 shrink-0 place-items-center rounded-full bg-[#fe8e01]">
            <Image src="/figma/frame3-03d3e761d6.svg" alt="" width={20} height={20} unoptimized />
          </span>
        </div>
      </div>
    </a>
  );
}

export default async function SectionPopularSafaris() {
  const catalog = await getItineraryCards();
  const featuredOrder = new Map(featured.map((entry, index) => [entry.slug, index]));
  const trips = catalog.flatMap(trip => {
    const index = featuredOrder.get(trip.slug);
    const curated = index === undefined ? undefined : featured[index];
    const listedUnder = [trip.category, ...(trip.alsoListedUnder ?? [])];
    const matchingTabs = categoryOrder.filter(tab => {
      if (tab === 'Zanzibar') return isZanzibarTrip(trip);
      return listedUnder.includes(tab === 'Honeymoon safari' ? 'Honeymoon' : tab);
    });
    const category = curated?.category ?? matchingTabs[0];
    if (!category) return [];
    return [{
      trip, category, order: index ?? featured.length,
      categories: [...new Set([category, ...(curated?.alsoFeaturedUnder ?? []), ...matchingTabs])],
    }];
  }).sort((first, second) => first.order - second.order);
  if (!trips.length) return null;
  const categories = categoryOrder.filter(name => trips.some(trip => trip.categories.includes(name)));
  return (
    <section className={"content-stretch flex flex-col gap-[48px] items-start pb-[200px] pt-[40px] px-[100px] relative w-full"} data-node-id="124:339" data-name="Section/Popular safaris" id={"popular"}>
      <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="124:340" data-name="Header">
        <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[620px]" data-node-id="110:1857" data-name="Heading/Script title">
          <p className="font-['Kaushan_Script'] leading-[1.1] mb-[-10px] relative shrink-0 text-[#fe8e01] text-[3.25rem] whitespace-nowrap" data-node-id="110:1858">
            Handpicked journeys
          </p>
          <h2 className="font-[Sigmar] leading-[0] min-w-full relative shrink-0 text-[#2a1d13] text-[3.5rem] w-[min-content]" data-node-id="110:1859">
            <span className="leading-[1.05]">{`Popular `}</span>
            <span className="leading-[1.05] text-[#fe8e01]">safaris</span>
          </h2>
        </div>
      </div>
      <FilterCollection className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
        <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="127:338" data-name="Tabs bar">
          <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0" data-node-id="127:339" data-name="Tabs">
            {['', ...categories].map(category => (
              <FilterTab key={category} category={category} className="flex shrink-0 items-center rounded-full border border-[#2a1d13]/10 bg-white px-6 py-[14px]">
                <p className="whitespace-nowrap font-[Sigmar] text-[1.0625rem]">{category || 'All trips'}</p>
              </FilterTab>
            ))}
          </div>
          <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0" data-node-id="127:350" data-name="Slider arrows">
            <CarouselDirection className="border-[1.5px] border-[rgba(42,29,19,0.25)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" direction={-1}>
              <div className="relative shrink-0 size-[20px]" data-node-id="127:352" data-name="Frame">
                <Image src={"/figma/frame-c537b1e794.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
              </div>
            </CarouselDirection>
            <CarouselDirection className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" direction={1}>
              <div className="relative shrink-0 size-[20px]" data-node-id="127:356" data-name="Frame">
                <Image src={"/figma/frame1-d2665f82b4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
              </div>
            </CarouselDirection>
          </div>
        </div>
        <CarouselViewport className="content-stretch flex gap-[24px] h-[574px] items-start relative shrink-0 w-full">
          {trips.map(({ trip, category, categories }) => (
            <FeaturedTrip key={trip.slug} categories={categories}>
              <PopularTripCard trip={trip} category={category} />
            </FeaturedTrip>
          ))}
        </CarouselViewport>
      </FilterCollection>
      <div id="view-all-safaris" className="content-stretch flex gap-[20px] items-center justify-center relative shrink-0 w-full" data-node-id="124:504" data-name="Footer">
        <a href={"/safaris"} className={"bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Button/Plan your trip"} >
          <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="124:506">
            View all safaris
          </p>
          <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="124:507" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="124:508" data-name="Frame">
              <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
        </a>
        <a href={plannerPath} className="[text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Kaushan_Script'] leading-[normal] not-italic relative shrink-0 text-[#fe8e01] text-[1.625rem] underline whitespace-nowrap">
          or let us build one around you
        </a>
      </div>
    </section>
  );
}
