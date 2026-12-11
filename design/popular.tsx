import { plannerPath } from '../app/site';
import { CarouselDirection, CarouselViewport } from '../components/carousel';
import { FeaturedTrip, FilterCollection, FilterTab } from '../components/catalog';
import { DesktopPhoto } from '../components/desktop-photo';
import Image from 'next/image';
import { itineraries, tripCover, tripDuration, tripPrice, tripUrl, type ItineraryCard } from '../content/itineraries';
import { maraSlug } from '../content/mara-river';

const categories = ['Great Migration', 'Wildlife', 'Honeymoon', 'Cultural'] as const;

const featured = [
  { slug: maraSlug, category: 'Great Migration', photo: '/figma/photo-05d389f384.webp', route: ['Arusha', 'Serengeti', 'Mara River'] },
  { slug: '7-days-luxury-fly-in-safari', category: 'Wildlife', desktopPhoto: '/figma/photo1-64172186c4.webp', route: ['Arusha', 'Serengeti', 'Ngorongoro'] },
  { slug: '7-days-romantic-safari-and-beach-escape', category: 'Honeymoon', photo: '/figma/photo2-c5b548c81a.webp', route: ['Safari', 'Zanzibar'] },
  { slug: '8-days-safari-wildebeest-calving-ndutu-area', category: 'Great Migration', photo: '/figma/card-itinerary-safari-wildebeest-calving-ndutu-area-6ad329f72c.webp' },
  { slug: '5-days-serengeti-migration-experience', category: 'Great Migration' },
  { slug: '3-days-serengeti-ngorongoro-classic-safari', category: 'Wildlife' },
  { slug: '4-days-tanzanias-iconic-safari-circuit', category: 'Wildlife' },
  { slug: '6-day-dream-honeymoon-safari', category: 'Honeymoon' },
  { slug: '7-day-honeymoon-safari-adventure', category: 'Honeymoon' },
  { slug: '3-days-longido-maasai-cultural-tours', category: 'Cultural' },
  { slug: '4-days-tanzania-cultural-adventure-tour', category: 'Cultural' },
  { slug: '4-days-wildlife-bushmen-experience', category: 'Cultural' },
] satisfies Array<{ slug: string; category: typeof categories[number]; photo?: string; desktopPhoto?: string; route?: string[] }>;

function PopularTripCard({ trip, category, photo, desktopPhoto, route = trip.destination.slice(0, 3) }: {
  trip: ItineraryCard; category: string; photo?: string; desktopPhoto?: string; route?: string[];
}) {
  const cover = tripCover(trip);
  const price = trip.price;
  return (
    <a href={tripUrl(trip)} data-name={`Card/Trip – ${category}`}
      className="relative flex h-full min-w-0 flex-col items-start overflow-clip rounded-[32px] border border-[#2a1d13]/6 bg-white px-3 pt-3 pb-6 shadow-[0px_20px_44px_-10px_rgba(42,29,19,0.08)]">
      <div data-name="Photo" className="relative flex h-[280px] w-full shrink-0 items-start overflow-clip rounded-[24px] p-[14px]">
        <DesktopPhoto src={photo ?? cover.src} desktopSrc={desktopPhoto} alt="" fill sizes="(max-width: 600px) 92vw, (max-width: 1000px) 48vw, 400px"
          className="pointer-events-none object-cover" style={{ objectPosition: cover.position }} />
        <div data-name="Days chip" className="relative flex items-center gap-1.5 rounded-full border border-white/50 px-3 py-[7px] text-[0.8125rem] font-semibold text-white backdrop-blur-[6px]">
          <Image src="/figma/frame2-d141db1255.svg" alt="" width={14} height={14} unoptimized />
          {tripDuration(trip)}
        </div>
      </div>
      <div data-name="Body" className="flex min-h-0 w-full flex-1 flex-col gap-4 px-[14px] pt-[22px]">
        <div>
          <p className="mb-[-2px] font-['Kaushan_Script'] text-[1.625rem] leading-[1.2] text-[var(--accent-heading)]">{category}</p>
          <h3 className="font-[Sigmar] text-[1.5rem] leading-[1.15] text-[var(--ink)]">{trip.title}</h3>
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

export default function SectionPopularSafaris() {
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
          {featured.map(({ slug, category, photo, desktopPhoto, route }) => {
            const trip = itineraries.find(item => item.slug === slug);
            if (!trip) return null;
            return (
              <FeaturedTrip key={slug} category={category}>
                <PopularTripCard trip={trip} category={category} photo={photo} desktopPhoto={desktopPhoto} route={route} />
              </FeaturedTrip>
            );
          })}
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
