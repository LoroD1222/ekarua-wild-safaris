import type { ItineraryCard } from '../content/itineraries';
import { CatalogTripCard } from './catalog-trip-card';
import Contact from './contact-cta';
import Link from 'next/link';
import { Navigation } from '../components/navigation';
import { FilterCollection, FilterForm, FilterField, FilterTab, SortTrips, CatalogResults } from '../components/catalog';
import Image from 'next/image';

export default function EkaruaItineraries({ trips, type, destination }: { trips: ItineraryCard[]; type?: string; destination?: string }) {
  return (
    <div className="bg-[#f9f3e8] content-stretch flex flex-col items-start relative size-full" data-node-id="140:134" data-name="Ekarua – Itineraries">
      <div className="content-stretch flex flex-col h-[620px] items-start overflow-clip relative shrink-0 w-full" data-node-id="140:135" data-name="Hero">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <Image src={"/figma/hero-eddd2038ad.webp"} alt={"Elephant on the Tanzanian savanna"} className={"absolute h-[240.43%] left-[-0.03%] max-w-none top-[-140.4%] w-[127.39%] -scale-x-100"} width={2400} height={1950} sizes="(max-width: 1920px) 100vw, 1920px" fetchPriority="high" preload />
          </div>
          <div className="absolute inset-0" style={{ backgroundImage: "var(--hero-copy-shade), linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%), linear-gradient(90deg, rgba(42, 29, 19, 0.35) 0%, rgba(42, 29, 19, 0.35) 100%)" }} />
        </div>
        <Navigation logo="/figma/image34-8e54cf5cab.webp" chevron="/figma/frame-99a7e2e4ed.svg" arrow="/figma/frame1-f03e1c299c.svg" tracking={true} />
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[20px] items-start not-italic overflow-clip pt-[90px] px-[100px] relative shrink-0 w-full" data-node-id="140:157" data-name="Hero content">
          <div className="content-stretch flex gap-[10px] items-center leading-[normal] overflow-clip relative shrink-0 text-[0.875rem] whitespace-nowrap" data-node-id="140:158" data-name="Breadcrumb">
            <Link href={"/"} className={"font-[Poppins] font-medium relative shrink-0 text-[rgba(249,243,232,0.75)]"} data-name={""} >
              Home
            </Link>
            <p className="font-[Poppins] font-medium relative shrink-0 text-[#fe8e01]" data-node-id="140:160">
              /
            </p>
            <Link href={"/safaris"} className={"font-[Poppins] font-semibold relative shrink-0 text-[#f9f3e8]"} data-name={""} >
              Itineraries
            </Link>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-[900px]" data-node-id="140:162" data-name="Heading/Script title">
            <p className="font-['Kaushan_Script'] leading-[1.1] mb-[-4px] relative shrink-0 text-[#fe8e01] text-[3.25rem] whitespace-nowrap" data-node-id="I140:162;97:262">
              Find your journey
            </p>
            <h1 className="font-[Sigmar] leading-[0] min-w-full relative shrink-0 text-[#f9f3e8] text-[4.5rem] w-[min-content]" data-node-id="I140:162;97:263">
              <span className="leading-[1.05]">{`Safari `}</span>
              <span className="leading-[1.05] text-[#fe8e01]">itineraries</span>
            </h1>
          </div>
          <p className="font-[Poppins] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-[rgba(249,243,232,0.85)] w-[600px]" data-node-id="140:165">
            Wildlife safaris, the Great Migration, Kilimanjaro climbs and beach escapes. Every trip is private and fully tailor-made around you.
          </p>
        </div>
        <div className="absolute flex h-[120px] items-center justify-center left-0 top-[502px] w-[1440px]" data-node-id="140:166">
          <div className="flex-none rotate-180">
            <div className="h-[120px] relative w-[1440px]" data-name="Divider/Brush edge">
              <Image src={"/figma/divider-brush-edge-226fca98d1.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={1440} height={120} unoptimized  />
            </div>
          </div>
        </div>
      </div>
      <FilterCollection initialType={type} initialDestination={destination} className={"content-stretch flex flex-col gap-[36px] items-start overflow-clip pb-[120px] pt-[40px] px-[100px] relative shrink-0 w-full"} >
        <FilterForm className={"bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[10px] py-[10px] relative rounded-[999px] shadow-[0px_16px_40px_-8px_rgba(42,29,19,0.08)] shrink-0 w-full"} >
          <FilterField className={"content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip px-[16px] py-[6px] relative"} name={"Trip type"}><div className="bg-[#efe3cf] border-[#fe8e01] border-[1.2px] border-dashed content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:173" data-name="Frame">
              <div className="relative shrink-0 size-[18px]" data-node-id="140:174" data-name="Frame">
                <Image src={"/figma/frame2-ced3bb0e9a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
              </div>
            </div></FilterField>
          <div className="bg-[rgba(42,29,19,0.1)] h-[40px] relative shrink-0 w-px" data-node-id="140:181" data-name="Rectangle" />
          <FilterField className={"content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip px-[16px] py-[6px] relative"} name={"Destination"} additionalChoices={trips.flatMap(trip => trip.destination)}><div className="bg-[#efe3cf] border-[#fe8e01] border-[1.2px] border-dashed content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:183" data-name="Frame">
              <div className="relative shrink-0 size-[18px]" data-node-id="140:184" data-name="Frame">
                <Image src={"/figma/frame4-96e1a5ae6f.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
              </div>
            </div></FilterField>
          <div className="bg-[rgba(42,29,19,0.1)] h-[40px] relative shrink-0 w-px" data-node-id="140:192" data-name="Rectangle" />
          <FilterField className={"content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip px-[16px] py-[6px] relative"} name={"Duration"}><div className="bg-[#efe3cf] border-[#fe8e01] border-[1.2px] border-dashed content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:194" data-name="Frame">
              <div className="relative shrink-0 size-[18px]" data-node-id="140:195" data-name="Frame">
                <Image src={"/figma/frame5-320956022d.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
              </div>
            </div></FilterField>
          <div className="bg-[rgba(42,29,19,0.1)] h-[40px] relative shrink-0 w-px" data-node-id="140:203" data-name="Rectangle" />
          <FilterField className={"content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip px-[16px] py-[6px] relative"} name={"Budget"}><div className="bg-[#efe3cf] border-[#fe8e01] border-[1.2px] border-dashed content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:205" data-name="Frame">
              <div className="relative shrink-0 size-[18px]" data-node-id="140:206" data-name="Frame">
                <Image src={"/figma/frame6-508de6c917.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
              </div>
            </div></FilterField>
          <button type="submit" className={"bg-[#fe8e01] content-stretch flex gap-[10px] items-center overflow-clip px-[26px] py-[18px] relative rounded-[999px] shrink-0"}>
            <div className="relative shrink-0 size-[18px]" data-node-id="140:215" data-name="Frame">
              <Image src={"/figma/frame7-0feb2118a5.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
            <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1rem] text-white whitespace-nowrap" data-node-id="140:218">
              Search
            </p>
          </button>
        </FilterForm>
        <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:219" data-name="Tabs row">
          <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="140:220" data-name="Tabs">
            <FilterTab className={"bg-[#2a1d13] content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={""}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#f9f3e8] text-[0.9375rem] whitespace-nowrap" data-node-id="140:222">
                All
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Wildlife"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="140:224">
                Wildlife
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Great Migration"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="140:226">
                Great Migration
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Kilimanjaro"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="140:228">
                Kilimanjaro
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Honeymoon"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="140:230">
                Honeymoon
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Cultural"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="140:232">
                Cultural
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Day trips"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="140:234">
                Day trips
              </p>
            </FilterTab>
          </div>
          <SortTrips className={"content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"} reviews={false} />
        </div>
        
        <CatalogResults countClass="text-sm text-[#6f6054]" cards={trips.map(trip => ({
          details: { type: trip.category, alsoListedUnder: trip.alsoListedUnder, destination: trip.destination, days: trip.days, price: trip.price || undefined },
          content: <CatalogTripCard trip={trip} />,
        }))} />
      </FilterCollection>
      <Contact variant="safaris" />
    </div>
  );
}
