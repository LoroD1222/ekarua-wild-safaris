import Contact from './contact-cta';
import Link from 'next/link';
import { Navigation } from '../components/navigation';
import { FilterCollection, FilterForm, FilterField, FilterTab, SortTrips, CatalogResults } from '../components/catalog';
import Image from 'next/image';
import { StandardFooter } from './standard-footer';

export default function EkaruaItineraries({ type, destination }: { type?: string; destination?: string }) {
  return (
    <div className="bg-[#f9f3e8] content-stretch flex flex-col items-start relative size-full" data-node-id="140:134" data-name="Ekarua – Itineraries">
      <div className="content-stretch flex flex-col h-[620px] items-start overflow-clip relative shrink-0 w-full" data-node-id="140:135" data-name="Hero">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <Image src={"/figma/hero-eddd2038ad.webp"} alt={"Elephant on the Tanzanian savanna"} className={"absolute h-[240.43%] left-[-0.03%] max-w-none top-[-140.4%] w-[127.39%] -scale-x-100"} width={2400} height={1950} sizes="(max-width: 760px) 100vw, 1440px" fetchPriority="high" preload />
          </div>
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%), linear-gradient(90deg, rgba(42, 29, 19, 0.35) 0%, rgba(42, 29, 19, 0.35) 100%)" }} />
        </div>
        <Navigation logo="/figma/image34-8e54cf5cab.webp" chevron="/figma/frame-99a7e2e4ed.svg" arrow="/figma/frame1-f03e1c299c.svg" tracking={true} />
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[20px] items-start not-italic overflow-clip pt-[90px] px-[100px] relative shrink-0 w-full" data-node-id="140:157" data-name="Hero content">
          <div className="content-stretch flex gap-[10px] items-center leading-[normal] overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="140:158" data-name="Breadcrumb">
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
            <p className="font-['Kaushan_Script'] leading-[1.1] mb-[-4px] relative shrink-0 text-[#fe8e01] text-[52px] whitespace-nowrap" data-node-id="I140:162;97:262">
              Find your journey
            </p>
            <h1 className="font-[Sigmar] leading-[0] min-w-full relative shrink-0 text-[#f9f3e8] text-[72px] w-[min-content]" data-node-id="I140:162;97:263">
              <span className="leading-[1.05]">{`Safari `}</span>
              <span className="leading-[1.05] text-[#fe8e01]">itineraries</span>
            </h1>
          </div>
          <p className="font-[Poppins] font-normal leading-[1.6] relative shrink-0 text-[18px] text-[rgba(249,243,232,0.85)] w-[600px]" data-node-id="140:165">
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
          <FilterField className={"content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip px-[16px] py-[6px] relative"} name={"Destination"}><div className="bg-[#efe3cf] border-[#fe8e01] border-[1.2px] border-dashed content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:183" data-name="Frame">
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
            <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap" data-node-id="140:218">
              Search
            </p>
          </button>
        </FilterForm>
        <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:219" data-name="Tabs row">
          <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="140:220" data-name="Tabs">
            <FilterTab className={"bg-[#2a1d13] content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={""}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#f9f3e8] text-[15px] whitespace-nowrap" data-node-id="140:222">
                All
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Wildlife"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[15px] whitespace-nowrap" data-node-id="140:224">
                Wildlife
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Great Migration"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[15px] whitespace-nowrap" data-node-id="140:226">
                Great Migration
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Kilimanjaro"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[15px] whitespace-nowrap" data-node-id="140:228">
                Kilimanjaro
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Honeymoon"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[15px] whitespace-nowrap" data-node-id="140:230">
                Honeymoon
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Cultural"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[15px] whitespace-nowrap" data-node-id="140:232">
                Cultural
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Day trips"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[15px] whitespace-nowrap" data-node-id="140:234">
                Day trips
              </p>
            </FilterTab>
          </div>
          <SortTrips className={"content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"} reviews={false} />
        </div>
        
        <CatalogResults countClass="text-sm text-[#6f6054]" cards={[{details:{"type":"Great Migration","destination":["Serengeti"],"days":7,"price":3800},content:(<a href={"/safaris/wildebeest-migration-mara-river-crossing"} className={"content-stretch flex flex-[1_0_0] flex-col h-[500px] items-start justify-between min-w-px overflow-clip p-[22px] relative rounded-[28px]"} data-name={"Card/Itinerary – Wildebeest Migration: Mara River Crossing"} >
              <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
                <Image src={"/figma/card-itinerary-wildebeest-migration-mara-river-crossing-a8c945bee0.webp"} alt={"Wildebeest Migration: Mara River Crossing"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:244" data-name="Frame">
                <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[36px] items-center overflow-clip px-[16px] relative rounded-[999px] shrink-0" data-node-id="140:245" data-name="Category chip">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-white tracking-[0.88px] whitespace-nowrap" data-node-id="140:246">
                    GREAT MIGRATION
                  </p>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[36px] items-center overflow-clip pl-[14px] pr-[16px] relative rounded-[999px] shrink-0" data-node-id="142:141" data-name="Days pill">
                  <div className="relative shrink-0 size-[15px]" data-node-id="142:142" data-name="Frame">
                    <Image src={"/figma/frame1-5eacee2a16.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="142:145">
                    7 Days
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="140:250" data-name="Content">
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.1] min-w-full not-italic relative shrink-0 text-[#f9f3e8] text-[26px] w-[min-content]" data-node-id="140:251">
                  Wildebeest Migration: Mara River Crossing
                </h2>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:252" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:253" data-name="Frame">
                    <Image src={"/figma/frame2-88e3e24ab4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="140:256">
                    From $3,800 pp
                  </p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:257" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:258" data-name="Frame">
                    <Image src={"/figma/frame3-082dcc6e7a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-normal leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.85)] whitespace-pre" data-node-id="140:261">{`Private guide & 4x4  ·  Full-board lodges`}</p>
                </div>
                <div className="bg-[rgba(255,255,255,0.2)] h-px relative shrink-0 w-full" data-node-id="140:262" data-name="Rectangle" />
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:263" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white tracking-[1.3px] whitespace-nowrap" data-node-id="140:264">
                    VIEW ITINERARY
                  </p>
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:265" data-name="Frame">
                    <div className="relative shrink-0 size-[18px]" data-node-id="140:266" data-name="Frame">
                      <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
            </a>)},
{details:{"type":"Wildlife","destination":["Serengeti","Ngorongoro"],"days":3,"price":2500},content:(<a href={"/?trip=Serengeti%20%26%20Ngorongoro%20Classic%20Safari#inquiry"} className={"content-stretch flex flex-[1_0_0] flex-col h-[500px] items-start justify-between min-w-px overflow-clip p-[22px] relative rounded-[28px]"} data-name={"Card/Itinerary – Serengeti & Ngorongoro Classic Safari"} >
              <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
                <Image src={"/figma/card-itinerary-serengeti-ngorongoro-classic-safari-440d095232.webp"} alt={"Serengeti & Ngorongoro Classic Safari"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:270" data-name="Frame">
                <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[36px] items-center overflow-clip px-[16px] relative rounded-[999px] shrink-0" data-node-id="140:271" data-name="Category chip">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-white tracking-[0.88px] whitespace-nowrap" data-node-id="140:272">
                    WILDLIFE
                  </p>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[36px] items-center overflow-clip pl-[14px] pr-[16px] relative rounded-[999px] shrink-0" data-node-id="142:146" data-name="Days pill">
                  <div className="relative shrink-0 size-[15px]" data-node-id="142:147" data-name="Frame">
                    <Image src={"/figma/frame1-5eacee2a16.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="142:150">
                    3 Days
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="140:276" data-name="Content">
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.1] min-w-full not-italic relative shrink-0 text-[#f9f3e8] text-[26px] w-[min-content]" data-node-id="140:277">{`Serengeti & Ngorongoro Classic Safari`}</h2>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:278" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:279" data-name="Frame">
                    <Image src={"/figma/frame2-88e3e24ab4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="140:282">
                    From $2,500 pp
                  </p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:283" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:284" data-name="Frame">
                    <Image src={"/figma/frame3-082dcc6e7a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-normal leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.85)] whitespace-pre" data-node-id="140:287">{`Private guide & 4x4  ·  Full-board lodges`}</p>
                </div>
                <div className="bg-[rgba(255,255,255,0.2)] h-px relative shrink-0 w-full" data-node-id="140:288" data-name="Rectangle" />
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:289" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white tracking-[1.3px] whitespace-nowrap" data-node-id="140:290">
                    VIEW ITINERARY
                  </p>
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:291" data-name="Frame">
                    <div className="relative shrink-0 size-[18px]" data-node-id="140:292" data-name="Frame">
                      <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
            </a>)},
{details:{"type":"Wildlife","destination":["Serengeti","Ngorongoro","Tarangire"],"days":4,"price":3200},content:(<a href={"/?trip=Tanzania's%20Iconic%20Safari%20Circuit#inquiry"} className={"content-stretch flex flex-[1_0_0] flex-col h-[500px] items-start justify-between min-w-px overflow-clip p-[22px] relative rounded-[28px]"} data-name={"Card/Itinerary – Tanzania's Iconic Safari Circuit"} >
              <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
                <Image src={"/figma/card-itinerary-tanzanias-iconic-safari-circuit-ffbb0317d8.webp"} alt={"Tanzania's Iconic Safari Circuit"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={2400} height={1807} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:296" data-name="Frame">
                <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[36px] items-center overflow-clip px-[16px] relative rounded-[999px] shrink-0" data-node-id="140:297" data-name="Category chip">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-white tracking-[0.88px] whitespace-nowrap" data-node-id="140:298">
                    WILDLIFE
                  </p>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[36px] items-center overflow-clip pl-[14px] pr-[16px] relative rounded-[999px] shrink-0" data-node-id="142:151" data-name="Days pill">
                  <div className="relative shrink-0 size-[15px]" data-node-id="142:152" data-name="Frame">
                    <Image src={"/figma/frame1-5eacee2a16.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="142:155">
                    4 Days
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="140:302" data-name="Content">
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.1] min-w-full not-italic relative shrink-0 text-[#f9f3e8] text-[26px] w-[min-content]" data-node-id="140:303">{`Tanzania's Iconic Safari Circuit`}</h2>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:304" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:305" data-name="Frame">
                    <Image src={"/figma/frame2-88e3e24ab4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="140:308">
                    From $3,200 pp
                  </p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:309" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:310" data-name="Frame">
                    <Image src={"/figma/frame3-082dcc6e7a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-normal leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.85)] whitespace-pre" data-node-id="140:313">{`Private guide & 4x4  ·  Full-board lodges`}</p>
                </div>
                <div className="bg-[rgba(255,255,255,0.2)] h-px relative shrink-0 w-full" data-node-id="140:314" data-name="Rectangle" />
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:315" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white tracking-[1.3px] whitespace-nowrap" data-node-id="140:316">
                    VIEW ITINERARY
                  </p>
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:317" data-name="Frame">
                    <div className="relative shrink-0 size-[18px]" data-node-id="140:318" data-name="Frame">
                      <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
            </a>)},
{details:{"type":"Wildlife","destination":["Serengeti","Ngorongoro"],"days":7,"price":5000},content:(<a href={"/?trip=Serengeti%20%26%20Ngorongoro%20Crater%20Fly-in%20Safari#inquiry"} className={"content-stretch flex flex-[1_0_0] flex-col h-[500px] items-start justify-between min-w-px overflow-clip p-[22px] relative rounded-[28px]"} data-name={"Card/Itinerary – Serengeti & Ngorongoro Crater Fly-in Safari"} >
              <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
                <Image src={"/figma/photo1-64172186c4.webp"} alt={"Serengeti & Ngorongoro Crater Fly-in Safari"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:323" data-name="Frame">
                <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[36px] items-center overflow-clip px-[16px] relative rounded-[999px] shrink-0" data-node-id="140:324" data-name="Category chip">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-white tracking-[0.88px] whitespace-nowrap" data-node-id="140:325">
                    WILDLIFE
                  </p>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[36px] items-center overflow-clip pl-[14px] pr-[16px] relative rounded-[999px] shrink-0" data-node-id="142:156" data-name="Days pill">
                  <div className="relative shrink-0 size-[15px]" data-node-id="142:157" data-name="Frame">
                    <Image src={"/figma/frame1-5eacee2a16.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="142:160">
                    7 Days
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="140:329" data-name="Content">
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.1] min-w-full not-italic relative shrink-0 text-[#f9f3e8] text-[26px] w-[min-content]" data-node-id="140:330">{`Serengeti & Ngorongoro Crater Fly-in Safari`}</h2>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:331" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:332" data-name="Frame">
                    <Image src={"/figma/frame2-88e3e24ab4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="140:335">
                    From $5,000 pp
                  </p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:336" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:337" data-name="Frame">
                    <Image src={"/figma/frame3-082dcc6e7a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-normal leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.85)] whitespace-pre" data-node-id="140:340">{`Private guide & 4x4  ·  Full-board lodges`}</p>
                </div>
                <div className="bg-[rgba(255,255,255,0.2)] h-px relative shrink-0 w-full" data-node-id="140:341" data-name="Rectangle" />
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:342" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white tracking-[1.3px] whitespace-nowrap" data-node-id="140:343">
                    VIEW ITINERARY
                  </p>
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:344" data-name="Frame">
                    <div className="relative shrink-0 size-[18px]" data-node-id="140:345" data-name="Frame">
                      <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
            </a>)},
{details:{"type":"Great Migration","destination":["Ndutu","Serengeti"],"days":8},content:(<a href={"/?trip=Safari%20Wildebeest%20Calving%20(Ndutu%20Area)#inquiry"} className={"content-stretch flex flex-[1_0_0] flex-col h-[500px] items-start justify-between min-w-px overflow-clip p-[22px] relative rounded-[28px]"} data-name={"Card/Itinerary – Safari Wildebeest Calving (Ndutu Area)"} >
              <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
                <Image src={"/figma/card-itinerary-safari-wildebeest-calving-ndutu-area-6ad329f72c.webp"} alt={"Safari Wildebeest Calving (Ndutu Area)"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:349" data-name="Frame">
                <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[36px] items-center overflow-clip px-[16px] relative rounded-[999px] shrink-0" data-node-id="140:350" data-name="Category chip">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-white tracking-[0.88px] whitespace-nowrap" data-node-id="140:351">
                    GREAT MIGRATION
                  </p>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[36px] items-center overflow-clip pl-[14px] pr-[16px] relative rounded-[999px] shrink-0" data-node-id="142:161" data-name="Days pill">
                  <div className="relative shrink-0 size-[15px]" data-node-id="142:162" data-name="Frame">
                    <Image src={"/figma/frame1-5eacee2a16.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="142:165">
                    8 Days
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="140:355" data-name="Content">
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.1] min-w-full not-italic relative shrink-0 text-[#f9f3e8] text-[26px] w-[min-content]" data-node-id="140:356">
                  Safari Wildebeest Calving (Ndutu Area)
                </h2>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:357" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:358" data-name="Frame">
                    <Image src={"/figma/frame2-88e3e24ab4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="140:361">
                    Price on request
                  </p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:362" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:363" data-name="Frame">
                    <Image src={"/figma/frame3-082dcc6e7a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-normal leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.85)] whitespace-pre" data-node-id="140:366">{`Private guide & 4x4  ·  Full-board lodges`}</p>
                </div>
                <div className="bg-[rgba(255,255,255,0.2)] h-px relative shrink-0 w-full" data-node-id="140:367" data-name="Rectangle" />
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:368" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white tracking-[1.3px] whitespace-nowrap" data-node-id="140:369">
                    VIEW ITINERARY
                  </p>
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:370" data-name="Frame">
                    <div className="relative shrink-0 size-[18px]" data-node-id="140:371" data-name="Frame">
                      <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
            </a>)},
{details:{"type":"Honeymoon","destination":["Zanzibar"],"days":7,"price":4800},content:(<a href={"/?trip=Romantic%20Safari%20and%20Beach%20Escape#inquiry"} className={"content-stretch flex flex-[1_0_0] flex-col h-[500px] items-start justify-between min-w-px overflow-clip p-[22px] relative rounded-[28px]"} data-name={"Card/Itinerary – Romantic Safari and Beach Escape"} >
              <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
                <Image src={"/figma/card-itinerary-romantic-safari-and-beach-escape-386b99fd3d.webp"} alt={"Romantic Safari and Beach Escape"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={2400} height={1807} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:375" data-name="Frame">
                <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[36px] items-center overflow-clip px-[16px] relative rounded-[999px] shrink-0" data-node-id="140:376" data-name="Category chip">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-white tracking-[0.88px] whitespace-nowrap" data-node-id="140:377">
                    HONEYMOON
                  </p>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[36px] items-center overflow-clip pl-[14px] pr-[16px] relative rounded-[999px] shrink-0" data-node-id="142:166" data-name="Days pill">
                  <div className="relative shrink-0 size-[15px]" data-node-id="142:167" data-name="Frame">
                    <Image src={"/figma/frame1-5eacee2a16.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="142:170">
                    7 Days
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="140:381" data-name="Content">
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.1] min-w-full not-italic relative shrink-0 text-[#f9f3e8] text-[26px] w-[min-content]" data-node-id="140:382">
                  Romantic Safari and Beach Escape
                </h2>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:383" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:384" data-name="Frame">
                    <Image src={"/figma/frame2-88e3e24ab4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="140:387">
                    From $4,800 pp
                  </p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:388" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:389" data-name="Frame">
                    <Image src={"/figma/frame3-082dcc6e7a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-normal leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.85)] whitespace-pre" data-node-id="140:392">{`Private guide & 4x4  ·  Full-board lodges`}</p>
                </div>
                <div className="bg-[rgba(255,255,255,0.2)] h-px relative shrink-0 w-full" data-node-id="140:393" data-name="Rectangle" />
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:394" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white tracking-[1.3px] whitespace-nowrap" data-node-id="140:395">
                    VIEW ITINERARY
                  </p>
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:396" data-name="Frame">
                    <div className="relative shrink-0 size-[18px]" data-node-id="140:397" data-name="Frame">
                      <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
            </a>)},
{details:{"type":"Kilimanjaro","destination":["Kilimanjaro"],"days":8,"price":4500},content:(<a href={"/climbing#lemosho"} className={"content-stretch flex flex-[1_0_0] flex-col h-[500px] items-start justify-between min-w-px overflow-clip p-[22px] relative rounded-[28px]"} data-name={"Card/Itinerary – Lemosho Route"} >
              <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
                <Image src={"/figma/card-route-lemosho-route-c5bc775cb9.webp"} alt={"Lemosho Route"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={1536} height={2048} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:402" data-name="Frame">
                <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[36px] items-center overflow-clip px-[16px] relative rounded-[999px] shrink-0" data-node-id="140:403" data-name="Category chip">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-white tracking-[0.88px] whitespace-nowrap" data-node-id="140:404">
                    KILIMANJARO
                  </p>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[36px] items-center overflow-clip pl-[14px] pr-[16px] relative rounded-[999px] shrink-0" data-node-id="142:171" data-name="Days pill">
                  <div className="relative shrink-0 size-[15px]" data-node-id="142:172" data-name="Frame">
                    <Image src={"/figma/frame1-5eacee2a16.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="142:175">
                    8 Days
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="140:408" data-name="Content">
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.1] min-w-full not-italic relative shrink-0 text-[#f9f3e8] text-[26px] w-[min-content]" data-node-id="140:409">
                  Lemosho Route
                </h2>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:410" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:411" data-name="Frame">
                    <Image src={"/figma/frame2-88e3e24ab4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="140:414">
                    From $4,500 pp
                  </p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:415" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:416" data-name="Frame">
                    <Image src={"/figma/frame3-082dcc6e7a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-normal leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.85)] whitespace-pre" data-node-id="140:419">{`Park fees  ·  Airport transfers`}</p>
                </div>
                <div className="bg-[rgba(255,255,255,0.2)] h-px relative shrink-0 w-full" data-node-id="140:420" data-name="Rectangle" />
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:421" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white tracking-[1.3px] whitespace-nowrap" data-node-id="140:422">
                    VIEW ITINERARY
                  </p>
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:423" data-name="Frame">
                    <div className="relative shrink-0 size-[18px]" data-node-id="140:424" data-name="Frame">
                      <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
            </a>)},
{details:{"type":"Kilimanjaro","destination":["Kilimanjaro"],"days":7,"price":3800},content:(<a href={"/climbing#machame"} className={"content-stretch flex flex-[1_0_0] flex-col h-[500px] items-start justify-between min-w-px overflow-clip p-[22px] relative rounded-[28px]"} data-name={"Card/Itinerary – Machame Route"} >
              <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
                <Image src={"/figma/card-itinerary-machame-route-7f4a06f276.webp"} alt={"Machame Route"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={1536} height={2048} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:428" data-name="Frame">
                <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[36px] items-center overflow-clip px-[16px] relative rounded-[999px] shrink-0" data-node-id="140:429" data-name="Category chip">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-white tracking-[0.88px] whitespace-nowrap" data-node-id="140:430">
                    KILIMANJARO
                  </p>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[36px] items-center overflow-clip pl-[14px] pr-[16px] relative rounded-[999px] shrink-0" data-node-id="142:176" data-name="Days pill">
                  <div className="relative shrink-0 size-[15px]" data-node-id="142:177" data-name="Frame">
                    <Image src={"/figma/frame1-5eacee2a16.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="142:180">
                    7 Days
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="140:434" data-name="Content">
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.1] min-w-full not-italic relative shrink-0 text-[#f9f3e8] text-[26px] w-[min-content]" data-node-id="140:435">
                  Machame Route
                </h2>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:436" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:437" data-name="Frame">
                    <Image src={"/figma/frame2-88e3e24ab4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="140:440">
                    From $3,800 pp
                  </p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:441" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:442" data-name="Frame">
                    <Image src={"/figma/frame3-082dcc6e7a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-normal leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.85)] whitespace-pre" data-node-id="140:445">{`Park fees  ·  Airport transfers`}</p>
                </div>
                <div className="bg-[rgba(255,255,255,0.2)] h-px relative shrink-0 w-full" data-node-id="140:446" data-name="Rectangle" />
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:447" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white tracking-[1.3px] whitespace-nowrap" data-node-id="140:448">
                    VIEW ITINERARY
                  </p>
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:449" data-name="Frame">
                    <div className="relative shrink-0 size-[18px]" data-node-id="140:450" data-name="Frame">
                      <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
            </a>)},
{details:{"type":"Cultural","destination":["Tarangire"],"days":4},content:(<a href={"/?trip=Wildlife%20%26%20Bushmen%20Experience#inquiry"} className={"content-stretch flex flex-[1_0_0] flex-col h-[500px] items-start justify-between min-w-px overflow-clip p-[22px] relative rounded-[28px]"} data-name={"Card/Itinerary – Wildlife & Bushmen Experience"} >
              <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
                <Image src={"/figma/card-itinerary-wildlife-bushmen-experience-a34ab8b425.webp"} alt={"Wildlife & Bushmen Experience"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={2400} height={1807} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:454" data-name="Frame">
                <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[36px] items-center overflow-clip px-[16px] relative rounded-[999px] shrink-0" data-node-id="140:455" data-name="Category chip">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-white tracking-[0.88px] whitespace-nowrap" data-node-id="140:456">
                    CULTURAL
                  </p>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[36px] items-center overflow-clip pl-[14px] pr-[16px] relative rounded-[999px] shrink-0" data-node-id="142:181" data-name="Days pill">
                  <div className="relative shrink-0 size-[15px]" data-node-id="142:182" data-name="Frame">
                    <Image src={"/figma/frame1-5eacee2a16.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="142:185">
                    4 Days
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="140:460" data-name="Content">
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.1] min-w-full not-italic relative shrink-0 text-[#f9f3e8] text-[26px] w-[min-content]" data-node-id="140:461">{`Wildlife & Bushmen Experience`}</h2>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:462" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:463" data-name="Frame">
                    <Image src={"/figma/frame2-88e3e24ab4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="140:466">
                    Price on request
                  </p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="140:467" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-node-id="140:468" data-name="Frame">
                    <Image src={"/figma/frame3-082dcc6e7a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-normal leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.85)] whitespace-pre" data-node-id="140:471">{`Private guide & 4x4  ·  Full-board lodges`}</p>
                </div>
                <div className="bg-[rgba(255,255,255,0.2)] h-px relative shrink-0 w-full" data-node-id="140:472" data-name="Rectangle" />
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="140:473" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white tracking-[1.3px] whitespace-nowrap" data-node-id="140:474">
                    VIEW ITINERARY
                  </p>
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="140:475" data-name="Frame">
                    <div className="relative shrink-0 size-[18px]" data-node-id="140:476" data-name="Frame">
                      <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
            </a>)}]} />
      </FilterCollection>
      <Contact variant="safaris" />
      <StandardFooter />
    </div>
  );
}
