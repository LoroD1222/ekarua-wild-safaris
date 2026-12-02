import { plannerPath } from '../app/site';
import Link from 'next/link';
import { CarouselDirection, CarouselViewport } from '../components/carousel';
import { FeaturedTrip, FeaturedEmptyState, FilterCollection, FilterTab } from '../components/catalog';
import Image from 'next/image';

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
            <FilterTab className={"bg-[#fe8e01] content-stretch flex items-start overflow-clip px-[24px] py-[14px] relative rounded-[999px] shrink-0"} category={""}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[1.0625rem] text-white whitespace-nowrap" data-node-id="127:341">
                All trips
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[24px] py-[14px] relative rounded-[999px] shrink-0"} category={"Great Migration"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1.0625rem] whitespace-nowrap" data-node-id="127:343">
                Great Migration
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[24px] py-[14px] relative rounded-[999px] shrink-0"} category={"Wildlife"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1.0625rem] whitespace-nowrap" data-node-id="127:345">
                Wildlife
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[24px] py-[14px] relative rounded-[999px] shrink-0"} category={"Honeymoon"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1.0625rem] whitespace-nowrap" data-node-id="127:347">
                Honeymoon
              </p>
            </FilterTab>
            <Link href="/safaris?type=Cultural" className="bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[24px] py-[14px] relative rounded-[999px] shrink-0">
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1.0625rem] whitespace-nowrap" data-node-id="127:349">
                Cultural
              </p>
            </Link>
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
          <FeaturedTrip category="Great Migration"><a href={"/safaris/wildebeest-migration-mara-river-crossing"} className={"bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip pb-[24px] pt-[12px] px-[12px] relative rounded-[32px] shadow-[0px_20px_44px_-10px_rgba(42,29,19,0.08)]"} data-name={"Card/Trip – Great Migration"} >
            <div className="content-stretch flex h-[280px] items-start justify-between overflow-clip pt-[14px] px-[14px] relative rounded-[24px] shrink-0 w-full" data-node-id="127:361" data-name="Photo">
              <Image src={"/figma/photo-05d389f384.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full"} width={2400} height={1350} sizes="(max-width: 760px) 100vw, 660px"  />
              <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.25)] border border-[rgba(255,255,255,0.5)] border-solid content-stretch flex gap-[6px] items-center overflow-clip px-[12px] py-[7px] relative rounded-[999px] shrink-0" data-node-id="127:362" data-name="Days chip">
                <div className="relative shrink-0 size-[14px]" data-node-id="127:363" data-name="Frame">
                  <Image src={"/figma/frame2-d141db1255.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={14} height={14} unoptimized  />
                </div>
                <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-white whitespace-nowrap" data-node-id="127:366">
                  7 days
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pt-[22px] px-[14px] relative w-full" data-node-id="127:367" data-name="Body">
              <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 w-full" data-node-id="127:368" data-name="Frame">
                <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-2px] relative shrink-0 text-[#fe8e01] text-[1.625rem] whitespace-nowrap" data-node-id="127:369">
                  Great Migration
                </p>
                <h3 className="font-[Sigmar] leading-[1.15] min-w-full relative shrink-0 text-[#2a1d13] text-[1.5rem] w-[min-content]" data-node-id="127:370">
                  Wildebeest Migration: Mara River Crossing
                </h3>
              </div>
              <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="127:371" data-name="Spacer" />
              <div className="content-center flex flex-wrap gap-[6px] items-center overflow-clip relative shrink-0 w-full" data-node-id="127:372" data-name="Route">
                <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="127:373" data-name="Frame">
                  <div className="relative shrink-0 size-[9px]" data-node-id="127:374" data-name="Ellipse">
                    <Image src={"/figma/ellipse-79103ebe65.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={9} height={9} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.8)] whitespace-nowrap" data-node-id="127:375">
                    Arusha
                  </p>
                </div>
                <div className="h-0 relative shrink-0 w-[20px]" data-node-id="127:376" data-name="Line">
                  <div className="absolute inset-[-1.5px_0_0_0]">
                    <Image src={"/figma/line-65f5130b29.svg"} alt={""} className={"block max-w-none size-full"} width={20} height={2} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="127:377" data-name="Frame">
                  <div className="relative shrink-0 size-[9px]" data-node-id="127:378" data-name="Ellipse">
                    <Image src={"/figma/ellipse-79103ebe65.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={9} height={9} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.8)] whitespace-nowrap" data-node-id="127:379">
                    Serengeti
                  </p>
                </div>
                <div className="h-0 relative shrink-0 w-[20px]" data-node-id="127:380" data-name="Line">
                  <div className="absolute inset-[-1.5px_0_0_0]">
                    <Image src={"/figma/line-65f5130b29.svg"} alt={""} className={"block max-w-none size-full"} width={20} height={2} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="127:381" data-name="Frame">
                  <div className="relative shrink-0 size-[9px]" data-node-id="127:382" data-name="Ellipse">
                    <Image src={"/figma/ellipse1-22ea090a6e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={9} height={9} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.8)] whitespace-nowrap" data-node-id="127:383">
                    Mara River
                  </p>
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-full" data-node-id="127:384" data-name="Line">
                <div className="absolute inset-[-1px_0_0_0]">
                  <Image src={"/figma/line1-e64fff88b5.svg"} alt={""} className={"block max-w-none size-full"} width={343} height={1} unoptimized  />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="127:385" data-name="Price row">
                <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="127:386" data-name="Frame">
                  <p className="font-[Poppins] font-normal relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.6)]" data-node-id="127:387">
                    From
                  </p>
                  <div className="content-stretch flex gap-[6px] items-baseline overflow-clip relative shrink-0" data-node-id="127:388" data-name="Frame">
                    <p className="font-[Sigmar] relative shrink-0 text-[#2a1d13] text-[1.75rem]" data-node-id="127:389">
                      $3,800
                    </p>
                    <p className="font-[Poppins] font-normal relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.6)]" data-node-id="127:390">
                      pp
                    </p>
                  </div>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="127:391" data-name="Open">
                  <div className="relative shrink-0 size-[20px]" data-node-id="127:392" data-name="Frame">
                    <Image src={"/figma/frame3-03d3e761d6.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                  </div>
                </div>
              </div>
            </div>
          </a></FeaturedTrip>
          <FeaturedTrip category="Wildlife"><a href={"/safaris/7-days-luxury-fly-in-safari"} className={"bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip pb-[24px] pt-[12px] px-[12px] relative rounded-[32px] shadow-[0px_20px_44px_-10px_rgba(42,29,19,0.08)]"} data-name={"Card/Trip – Wildlife"} >
            <div className="content-stretch flex h-[280px] items-start justify-between overflow-clip pt-[14px] px-[14px] relative rounded-[24px] shrink-0 w-full" data-node-id="127:396" data-name="Photo">
              <Image src={"/figma/photo1-64172186c4.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 100vw, 660px"  />
              <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.25)] border border-[rgba(255,255,255,0.5)] border-solid content-stretch flex gap-[6px] items-center overflow-clip px-[12px] py-[7px] relative rounded-[999px] shrink-0" data-node-id="127:397" data-name="Days chip">
                <div className="relative shrink-0 size-[14px]" data-node-id="127:398" data-name="Frame">
                  <Image src={"/figma/frame2-d141db1255.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={14} height={14} unoptimized  />
                </div>
                <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-white whitespace-nowrap" data-node-id="127:401">
                  7 days
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pt-[22px] px-[14px] relative w-full" data-node-id="127:402" data-name="Body">
              <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 w-full" data-node-id="127:403" data-name="Frame">
                <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-2px] relative shrink-0 text-[#fe8e01] text-[1.625rem] whitespace-nowrap" data-node-id="127:404">
                  Wildlife
                </p>
                <h3 className="font-[Sigmar] leading-[1.15] min-w-full relative shrink-0 text-[#2a1d13] text-[1.5rem] w-[min-content]" data-node-id="127:405">{`Serengeti & Ngorongoro Crater Fly-in`}</h3>
              </div>
              <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="127:406" data-name="Spacer" />
              <div className="content-center flex flex-wrap gap-[6px] items-center overflow-clip relative shrink-0 w-full" data-node-id="127:407" data-name="Route">
                <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="127:408" data-name="Frame">
                  <div className="relative shrink-0 size-[9px]" data-node-id="127:409" data-name="Ellipse">
                    <Image src={"/figma/ellipse-79103ebe65.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={9} height={9} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.8)] whitespace-nowrap" data-node-id="127:410">
                    Arusha
                  </p>
                </div>
                <div className="h-0 relative shrink-0 w-[20px]" data-node-id="127:411" data-name="Line">
                  <div className="absolute inset-[-1.5px_0_0_0]">
                    <Image src={"/figma/line-65f5130b29.svg"} alt={""} className={"block max-w-none size-full"} width={20} height={2} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="127:412" data-name="Frame">
                  <div className="relative shrink-0 size-[9px]" data-node-id="127:413" data-name="Ellipse">
                    <Image src={"/figma/ellipse-79103ebe65.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={9} height={9} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.8)] whitespace-nowrap" data-node-id="127:414">
                    Serengeti
                  </p>
                </div>
                <div className="h-0 relative shrink-0 w-[20px]" data-node-id="127:415" data-name="Line">
                  <div className="absolute inset-[-1.5px_0_0_0]">
                    <Image src={"/figma/line-65f5130b29.svg"} alt={""} className={"block max-w-none size-full"} width={20} height={2} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="127:416" data-name="Frame">
                  <div className="relative shrink-0 size-[9px]" data-node-id="127:417" data-name="Ellipse">
                    <Image src={"/figma/ellipse1-22ea090a6e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={9} height={9} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.8)] whitespace-nowrap" data-node-id="127:418">
                    Ngorongoro
                  </p>
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-full" data-node-id="127:419" data-name="Line">
                <div className="absolute inset-[-1px_0_0_0]">
                  <Image src={"/figma/line2-b3e0867f51.svg"} alt={""} className={"block max-w-none size-full"} width={343} height={1} unoptimized  />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="127:420" data-name="Price row">
                <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="127:421" data-name="Frame">
                  <p className="font-[Poppins] font-normal relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.6)]" data-node-id="127:422">
                    From
                  </p>
                  <div className="content-stretch flex gap-[6px] items-baseline overflow-clip relative shrink-0" data-node-id="127:423" data-name="Frame">
                    <p className="font-[Sigmar] relative shrink-0 text-[#2a1d13] text-[1.75rem]" data-node-id="127:424">
                      $5,000
                    </p>
                    <p className="font-[Poppins] font-normal relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.6)]" data-node-id="127:425">
                      pp
                    </p>
                  </div>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="127:426" data-name="Open">
                  <div className="relative shrink-0 size-[20px]" data-node-id="127:427" data-name="Frame">
                    <Image src={"/figma/frame3-03d3e761d6.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                  </div>
                </div>
              </div>
            </div>
          </a></FeaturedTrip>
          <FeaturedTrip category="Honeymoon"><a href={"/safaris/7-days-romantic-safari-and-beach-escape"} className={"bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip pb-[24px] pt-[12px] px-[12px] relative rounded-[32px] shadow-[0px_20px_44px_-10px_rgba(42,29,19,0.08)]"} data-name={"Card/Trip – Honeymoon"} >
            <div className="content-stretch flex h-[280px] items-start justify-between overflow-clip pt-[14px] px-[14px] relative rounded-[24px] shrink-0 w-full" data-node-id="127:431" data-name="Photo">
              <Image src={"/figma/photo2-c5b548c81a.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full"} width={1650} height={2200} sizes="(max-width: 760px) 100vw, 660px"  />
              <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.25)] border border-[rgba(255,255,255,0.5)] border-solid content-stretch flex gap-[6px] items-center overflow-clip px-[12px] py-[7px] relative rounded-[999px] shrink-0" data-node-id="127:432" data-name="Days chip">
                <div className="relative shrink-0 size-[14px]" data-node-id="127:433" data-name="Frame">
                  <Image src={"/figma/frame2-d141db1255.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={14} height={14} unoptimized  />
                </div>
                <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-white whitespace-nowrap" data-node-id="127:436">
                  7 days
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pt-[22px] px-[14px] relative w-full" data-node-id="127:437" data-name="Body">
              <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 w-full" data-node-id="127:438" data-name="Frame">
                <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-2px] relative shrink-0 text-[#fe8e01] text-[1.625rem] whitespace-nowrap" data-node-id="127:439">
                  Honeymoon
                </p>
                <h3 className="font-[Sigmar] leading-[1.15] min-w-full relative shrink-0 text-[#2a1d13] text-[1.5rem] w-[min-content]" data-node-id="127:440">
                  Romantic Safari and Beach Escape
                </h3>
              </div>
              <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="127:441" data-name="Spacer" />
              <div className="content-center flex flex-wrap gap-[6px] items-center overflow-clip relative shrink-0 w-full" data-node-id="127:442" data-name="Route">
                <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="127:443" data-name="Frame">
                  <div className="relative shrink-0 size-[9px]" data-node-id="127:444" data-name="Ellipse">
                    <Image src={"/figma/ellipse-79103ebe65.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={9} height={9} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.8)] whitespace-nowrap" data-node-id="127:445">
                    Safari
                  </p>
                </div>
                <div className="h-0 relative shrink-0 w-[20px]" data-node-id="127:446" data-name="Line">
                  <div className="absolute inset-[-1.5px_0_0_0]">
                    <Image src={"/figma/line-65f5130b29.svg"} alt={""} className={"block max-w-none size-full"} width={20} height={2} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="127:447" data-name="Frame">
                  <div className="relative shrink-0 size-[9px]" data-node-id="127:448" data-name="Ellipse">
                    <Image src={"/figma/ellipse1-22ea090a6e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={9} height={9} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.8)] whitespace-nowrap" data-node-id="127:449">
                    Zanzibar
                  </p>
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-full" data-node-id="127:450" data-name="Line">
                <div className="absolute inset-[-1px_0_0_0]">
                  <Image src={"/figma/line2-b3e0867f51.svg"} alt={""} className={"block max-w-none size-full"} width={343} height={1} unoptimized  />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="127:451" data-name="Price row">
                <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="127:452" data-name="Frame">
                  <p className="font-[Poppins] font-normal relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.6)]" data-node-id="127:453">
                    From
                  </p>
                  <div className="content-stretch flex gap-[6px] items-baseline overflow-clip relative shrink-0" data-node-id="127:454" data-name="Frame">
                    <p className="font-[Sigmar] relative shrink-0 text-[#2a1d13] text-[1.75rem]" data-node-id="127:455">
                      $4,800
                    </p>
                    <p className="font-[Poppins] font-normal relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.6)]" data-node-id="127:456">
                      pp
                    </p>
                  </div>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="127:457" data-name="Open">
                  <div className="relative shrink-0 size-[20px]" data-node-id="127:458" data-name="Frame">
                    <Image src={"/figma/frame3-03d3e761d6.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                  </div>
                </div>
              </div>
            </div>
          </a></FeaturedTrip>
        </CarouselViewport>
        <FeaturedEmptyState categories={["Great Migration", "Wildlife", "Honeymoon"]} />
      </FilterCollection>
      <div className="content-stretch flex gap-[20px] items-center justify-center overflow-clip relative shrink-0 w-full" data-node-id="124:504" data-name="Footer">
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
