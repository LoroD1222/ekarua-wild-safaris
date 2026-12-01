import Contact from './contact-cta';
import { IslandStories } from './island-stories';
import Link from 'next/link';
import { HeadingScriptTitle } from '../components/section-heading';
import { Navigation } from '../components/navigation';
import Image from 'next/image';

const imgSafariPhoto = "/figma/safari-photo-f0ce8f851d.svg";
const imgRectangle52 = "/figma/rectangle52-bf31a583f5.svg";
export default function EkaruaZanzibarBeachHolidays() {
  return (
    <div className="bg-[#f9f3e8] content-stretch flex flex-col items-start relative size-full" data-node-id="156:231" data-name="Ekarua – Zanzibar beach holidays">
      <div className="content-stretch flex flex-col gap-[110px] items-start overflow-clip pb-[180px] relative shrink-0 w-full" data-node-id="156:232" data-name="Hero">
        <Image src={"/figma/card-destination-zanzibar-79f83192b0.webp"} alt={"Zanzibar coastline"} className={"absolute inset-0 max-w-none object-cover pointer-events-none size-full"} width={2400} height={1507} sizes="(max-width: 1920px) 100vw, 1920px" fetchPriority="high" preload />
        <div className="absolute inset-0" data-node-id="164:221" style={{ backgroundImage: "var(--hero-copy-shade), linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%), linear-gradient(90deg, rgba(42, 29, 19, 0.45) 0%, rgba(42, 29, 19, 0.45) 100%)" }} data-name="Overlay" />
        <Navigation logo="/figma/image34-8e54cf5cab.webp" chevron="/figma/frame-99a7e2e4ed.svg" arrow="/figma/frame1-f03e1c299c.svg" tracking={false} />
        <div className="content-stretch flex flex-col gap-[18px] items-start overflow-clip px-[100px] relative shrink-0 w-full" data-node-id="156:254" data-name="Hero content">
          <div className="[word-break:break-word] content-stretch flex gap-[10px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[0.875rem] whitespace-nowrap" data-node-id="156:255" data-name="Frame">
            <Link href="/" className="font-[Poppins] font-medium relative shrink-0 text-[rgba(249,243,232,0.75)]" data-node-id="156:256">
              Home
            </Link>
            <p className="font-[Poppins] font-medium relative shrink-0 text-[#fe8e01]" data-node-id="156:257">
              /
            </p>
            <p className="font-[Poppins] font-semibold relative shrink-0 text-[#f9f3e8]" data-node-id="156:258">
              Zanzibar
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="156:259" data-name="Frame">
            <p className="font-['Kaushan_Script'] leading-[1.2] relative shrink-0 text-[#fe8e01] text-[2.75rem]" data-node-id="156:260">
              A paradise waiting for you
            </p>
            <h1 className="font-[Sigmar] leading-[0] relative shrink-0 text-[#f9f3e8] text-[4.5rem]" data-node-id="156:261">
              <span className="block leading-[1.02] mb-0">Zanzibar beach</span>{' '}
              <span className="block leading-[1.02] text-[#fe8e01]">holidays</span>
            </h1>
          </div>
          <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] not-italic relative shrink-0 text-[1.1875rem] text-[rgba(249,243,232,0.88)] w-[620px]" data-node-id="156:262">
            White sand, clear blue water and the spice-scented streets of Stone Town. The perfect way to unwind after safari, or a holiday on its own.
          </p>
          <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0" data-node-id="156:263" data-name="Frame">
            <a href={"/#contact"} className={"bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Button/Plan your trip"} >
              <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="156:265">
                Plan your beach escape
              </p>
              <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="156:266" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="156:267" data-name="Frame">
                  <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                </div>
              </div>
            </a>
            <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.14)] border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex gap-[10px] h-[64px] items-center overflow-clip px-[18px] relative rounded-[999px] shrink-0" data-node-id="156:269" data-name="Weather chip">
              <div className="relative shrink-0 size-[22px]" data-node-id="156:270" data-name="Frame">
                <Image src={"/figma/frame3-e8aa58767a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={22} height={22} unoptimized  />
              </div>
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.9375rem] text-white whitespace-nowrap" data-node-id="156:273">
                Warm all year · 24–28°C
              </p>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[120px] items-center justify-center left-0 top-[697px] w-[1440px]" data-node-id="156:274">
          <div className="flex-none rotate-180">
            <div className="h-[120px] relative w-[1440px]" data-name="Divider/Brush edge">
              <Image src={"/figma/divider-brush-edge-82889dee09.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={1440} height={120} unoptimized  />
            </div>
          </div>
        </div>
      </div>
      <section className="content-stretch flex flex-col gap-[48px] items-start overflow-clip pb-[110px] pt-[60px] px-[100px] relative shrink-0 w-full" data-node-id="156:278" data-name="Section/Island highlights">
        <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="156:279" data-name="Frame">
          <HeadingScriptTitle highlight="Zanzibar"
            className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[620px]"
            script="Island life"
            theme="Dark"
            title="Why you'll love
Zanzibar"
          />
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="156:283" data-name="Frame">
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] not-italic relative shrink-0 text-[1.0625rem] text-[rgba(42,29,19,0.75)] w-[440px]" data-node-id="156:284">
              A tropical island in the Indian Ocean, with beaches, history and food that make it the perfect end to a Tanzania trip.
            </p>
          </div>
        </div>
        <IslandStories />
      </section>
      <section className="content-stretch flex flex-col gap-[48px] items-start overflow-clip pb-[110px] pt-[20px] px-[100px] relative shrink-0 w-full" data-node-id="156:342" data-name="Section/Zanzibar packages">
        <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="156:343" data-name="Frame">
          <HeadingScriptTitle highlight="holidays"
            className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[620px]"
            script="Beach packages"
            theme="Dark"
            title="Zanzibar
holidays"
          />
          <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0" data-node-id="156:347" data-name="Frame">
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] not-italic relative shrink-0 text-[1.0625rem] text-[rgba(42,29,19,0.75)] w-[440px]" data-node-id="156:348">
              Short beach breaks you can book on their own or add to the end of your safari.
            </p>
            <a href={"/safaris?destination=Zanzibar"} className={"bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Button/Plan your trip"} >
              <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="156:350">
                View all trips
              </p>
              <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="156:351" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="156:352" data-name="Frame">
                  <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                </div>
              </div>
            </a>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="156:354" data-name="Frame">
          <a href={"/safaris/4-days-zanzibar-honeymoon-tour"} className={"bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip pb-[24px] pt-[12px] px-[12px] relative rounded-[32px] shadow-[0px_20px_44px_-10px_rgba(42,29,19,0.08)]"} data-name={"Card/Package – Zanzibar Honeymoon Tour"} >
            <div className="content-stretch flex h-[270px] items-start justify-between overflow-clip pt-[14px] px-[14px] relative rounded-[24px] shrink-0 w-full" data-node-id="156:356" data-name="Photo">
              <Image src={"/figma/audit-photo-847f59960c.webp"} alt={"Zanzibar Honeymoon Tour"} className={"absolute inset-0 max-w-none object-cover pointer-events-none size-full"} width={447} height={447} sizes="(max-width: 760px) 100vw, 660px"  />
              <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[34px] items-center overflow-clip px-[14px] relative rounded-[999px] shrink-0" data-node-id="156:357" data-name="Frame">
                <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.6875rem] text-white tracking-[0.88px] whitespace-nowrap" data-node-id="156:358">
                  HONEYMOON
                </p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[34px] items-center overflow-clip pl-[12px] pr-[14px] relative rounded-[999px] shrink-0" data-node-id="156:359" data-name="Frame">
                <div className="relative shrink-0 size-[14px]" data-node-id="156:360" data-name="Frame">
                  <Image src={"/figma/frame10-aeceb960f4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={14} height={14} unoptimized  />
                </div>
                <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[0.875rem] text-white whitespace-nowrap" data-node-id="156:363">
                  4 Days
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pt-[22px] px-[14px] relative shrink-0 w-full" data-node-id="156:364" data-name="Frame">
              <h3 className="[word-break:break-word] font-[Sigmar] leading-[1.15] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.5rem] w-[min-content]" data-node-id="156:365">
                Zanzibar Honeymoon Tour
              </h3>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="156:366" data-name="Frame">
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="156:367" data-name="Frame">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="156:368" data-name="Frame">
                    <div className="relative shrink-0 size-[12px]" data-node-id="156:369" data-name="Frame">
                      <Image src={"/figma/frame2-534aeea41a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={12} height={12} unoptimized  />
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.875rem] whitespace-nowrap" data-node-id="156:371">
                    All accommodation
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="156:372" data-name="Frame">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="156:373" data-name="Frame">
                    <div className="relative shrink-0 size-[12px]" data-node-id="156:374" data-name="Frame">
                      <Image src={"/figma/frame2-534aeea41a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={12} height={12} unoptimized  />
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.875rem] whitespace-nowrap" data-node-id="156:376">
                    24/7 service
                  </p>
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-full" data-node-id="156:377" data-name="Line">
                <div className="absolute inset-[-1px_0_0_0]">
                  <Image src={"/figma/line1-e64fff88b5.svg"} alt={""} className={"block max-w-none size-full"} width={343} height={1} unoptimized  />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="156:378" data-name="Frame">
                <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1.125rem] whitespace-nowrap" data-node-id="156:379">
                  Price on request
                </p>
                <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="156:380" data-name="Frame">
                  <div className="relative shrink-0 size-[18px]" data-node-id="156:381" data-name="Frame">
                    <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                  </div>
                </div>
              </div>
            </div>
          </a>
          <a href={"/safaris/5-days-zanzibar-beach-tour"} className={"bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip pb-[24px] pt-[12px] px-[12px] relative rounded-[32px] shadow-[0px_20px_44px_-10px_rgba(42,29,19,0.08)]"} data-name={"Card/Package – Zanzibar Beach Tour"} >
            <div className="content-stretch flex h-[270px] items-start justify-between overflow-clip pt-[14px] px-[14px] relative rounded-[24px] shrink-0 w-full" data-node-id="156:385" data-name="Photo">
              <Image src={"/figma/card-destination-zanzibar-79f83192b0.webp"} alt={"Zanzibar coastline"} className={"absolute inset-0 max-w-none object-cover pointer-events-none size-full"} width={2400} height={1507} sizes="(max-width: 760px) 100vw, 1440px" fetchPriority="high" preload />
              <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[34px] items-center overflow-clip px-[14px] relative rounded-[999px] shrink-0" data-node-id="156:386" data-name="Frame">
                <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.6875rem] text-white tracking-[0.88px] whitespace-nowrap" data-node-id="156:387">
                  BEACH
                </p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[34px] items-center overflow-clip pl-[12px] pr-[14px] relative rounded-[999px] shrink-0" data-node-id="156:388" data-name="Frame">
                <div className="relative shrink-0 size-[14px]" data-node-id="156:389" data-name="Frame">
                  <Image src={"/figma/frame10-aeceb960f4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={14} height={14} unoptimized  />
                </div>
                <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[0.875rem] text-white whitespace-nowrap" data-node-id="156:392">
                  5 Days
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pt-[22px] px-[14px] relative shrink-0 w-full" data-node-id="156:393" data-name="Frame">
              <h3 className="[word-break:break-word] font-[Sigmar] leading-[1.15] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.5rem] w-[min-content]" data-node-id="156:394">
                Zanzibar Beach Tour
              </h3>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="156:395" data-name="Frame">
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="156:396" data-name="Frame">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="156:397" data-name="Frame">
                    <div className="relative shrink-0 size-[12px]" data-node-id="156:398" data-name="Frame">
                      <Image src={"/figma/frame2-534aeea41a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={12} height={12} unoptimized  />
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.875rem] whitespace-nowrap" data-node-id="156:400">
                    All accommodation
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="156:401" data-name="Frame">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="156:402" data-name="Frame">
                    <div className="relative shrink-0 size-[12px]" data-node-id="156:403" data-name="Frame">
                      <Image src={"/figma/frame2-534aeea41a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={12} height={12} unoptimized  />
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.875rem] whitespace-nowrap" data-node-id="156:405">
                    Breakfast included
                  </p>
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-full" data-node-id="156:406" data-name="Line">
                <div className="absolute inset-[-1px_0_0_0]">
                  <Image src={"/figma/line2-b3e0867f51.svg"} alt={""} className={"block max-w-none size-full"} width={343} height={1} unoptimized  />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="156:407" data-name="Frame">
                <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1.125rem] whitespace-nowrap" data-node-id="156:408">
                  Price on request
                </p>
                <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="156:409" data-name="Frame">
                  <div className="relative shrink-0 size-[18px]" data-node-id="156:410" data-name="Frame">
                    <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                  </div>
                </div>
              </div>
            </div>
          </a>
          <a href={"/safaris/3-days-zanzibar-beach-vacation"} className={"bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip pb-[24px] pt-[12px] px-[12px] relative rounded-[32px] shadow-[0px_20px_44px_-10px_rgba(42,29,19,0.08)]"} data-name={"Card/Package – Zanzibar Beach Vacation"} >
            <div className="content-stretch flex h-[270px] items-start justify-between overflow-clip pt-[14px] px-[14px] relative rounded-[24px] shrink-0 w-full" data-node-id="156:414" data-name="Photo">
              <Image src={"/figma/audit-photo1-388db90bd6.webp"} alt={"Zanzibar Beach Vacation"} className={"absolute inset-0 max-w-none object-cover pointer-events-none size-full"} width={415} height={739} sizes="(max-width: 760px) 100vw, 660px"  />
              <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[34px] items-center overflow-clip px-[14px] relative rounded-[999px] shrink-0" data-node-id="156:415" data-name="Frame">
                <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.6875rem] text-white tracking-[0.88px] whitespace-nowrap" data-node-id="156:416">
                  SHORT BREAK
                </p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[34px] items-center overflow-clip pl-[12px] pr-[14px] relative rounded-[999px] shrink-0" data-node-id="156:417" data-name="Frame">
                <div className="relative shrink-0 size-[14px]" data-node-id="156:418" data-name="Frame">
                  <Image src={"/figma/frame10-aeceb960f4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={14} height={14} unoptimized  />
                </div>
                <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[0.875rem] text-white whitespace-nowrap" data-node-id="156:421">
                  3 Days
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pt-[22px] px-[14px] relative shrink-0 w-full" data-node-id="156:422" data-name="Frame">
              <h3 className="[word-break:break-word] font-[Sigmar] leading-[1.15] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.5rem] w-[min-content]" data-node-id="156:423">
                Zanzibar Beach Vacation
              </h3>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="156:424" data-name="Frame">
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="156:425" data-name="Frame">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="156:426" data-name="Frame">
                    <div className="relative shrink-0 size-[12px]" data-node-id="156:427" data-name="Frame">
                      <Image src={"/figma/frame2-534aeea41a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={12} height={12} unoptimized  />
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.875rem] whitespace-nowrap" data-node-id="156:429">
                    All accommodation
                  </p>
                </div>
                <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="156:430" data-name="Frame">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[20px]" data-node-id="156:431" data-name="Frame">
                    <div className="relative shrink-0 size-[12px]" data-node-id="156:432" data-name="Frame">
                      <Image src={"/figma/frame2-534aeea41a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={12} height={12} unoptimized  />
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.875rem] whitespace-nowrap" data-node-id="156:434">
                    Breakfast included
                  </p>
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-full" data-node-id="156:435" data-name="Line">
                <div className="absolute inset-[-1px_0_0_0]">
                  <Image src={"/figma/line2-b3e0867f51.svg"} alt={""} className={"block max-w-none size-full"} width={343} height={1} unoptimized  />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="156:436" data-name="Frame">
                <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1.125rem] whitespace-nowrap" data-node-id="156:437">
                  Price on request
                </p>
                <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="156:438" data-name="Frame">
                  <div className="relative shrink-0 size-[18px]" data-node-id="156:439" data-name="Frame">
                    <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                  </div>
                </div>
              </div>
            </div>
          </a>
        </div>
      </section>
      <section className="content-stretch flex items-start overflow-clip pb-[110px] px-[100px] relative shrink-0 w-full" data-node-id="156:442" data-name="Section/Safari + beach">
        <div className="bg-[#2a1d13] content-stretch flex flex-[1_0_0] gap-[40px] items-center min-w-px overflow-clip pl-[56px] pr-[40px] py-[48px] relative rounded-[40px]" data-node-id="156:443" data-name="Frame">
          <div className="absolute inset-0 overflow-clip" data-node-id="166:221" data-name="Photo blend">
            <div className="absolute h-[396px] left-[471.2px] top-0 w-[768.8px]" data-node-id="166:222" data-name="Zanzibar photo">
              <Image src={"/figma/card-destination-zanzibar-79f83192b0.webp"} alt={"Zanzibar coastline"} className={"absolute inset-0 max-w-none object-cover pointer-events-none size-full"} width={2400} height={1507} sizes="(max-width: 760px) 100vw, 1440px" fetchPriority="high" preload />
            </div>
            <div className="absolute contents left-0 top-0" data-node-id="166:225" data-name="Safari (faded)">
              <div className="absolute h-[396px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[818.4px_396px] top-0 w-[818.4px]" data-node-id="166:224" style={{ maskImage: `url("${imgSafariPhoto}")` }} data-name="Safari photo">
                <Image src={"/figma/audit-safari-photo1-98ae6efefb.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none size-full"} width={2400} height={1600} sizes="(max-width: 760px) 100vw, 660px"  />
              </div>
            </div>
            <div className="absolute h-[396px] left-0 top-0 w-[1240px]" data-node-id="166:226" style={{ backgroundImage: "linear-gradient(90deg, rgba(42, 29, 19, 0.9) 0%, rgba(42, 29, 19, 0.6) 45%, rgba(42, 29, 19, 0.05) 75%, rgba(42, 29, 19, 0) 100%)" }} data-name="Text shade" />
            <div className="absolute backdrop-blur-[7px] bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.5)] border-solid content-stretch flex gap-[6px] items-center left-[582.8px] overflow-clip pl-[12px] pr-[14px] py-[7px] rounded-[999px] top-[24px]" data-node-id="166:227" data-name="Chip/Serengeti">
              <div className="relative shrink-0 size-[14px]" data-node-id="166:228" data-name="Frame">
                <Image src={"/figma/frame13-39f520a22c.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={14} height={14} unoptimized  />
              </div>
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-white whitespace-nowrap" data-node-id="166:231">
                Serengeti
              </p>
            </div>
            <div className="absolute backdrop-blur-[7px] bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.5)] border-solid content-stretch flex gap-[6px] items-center left-[1114px] overflow-clip pl-[12px] pr-[14px] py-[7px] rounded-[999px] top-[24px]" data-node-id="166:232" data-name="Chip/Zanzibar">
              <div className="relative shrink-0 size-[14px]" data-node-id="166:233" data-name="Frame">
                <Image src={"/figma/frame13-39f520a22c.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={14} height={14} unoptimized  />
              </div>
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-white whitespace-nowrap" data-node-id="166:236">
                Zanzibar
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip relative" data-node-id="156:444" data-name="Frame">
            <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="156:445" data-name="Frame">
              <p className="font-['Kaushan_Script'] leading-[1.2] relative shrink-0 text-[#fe8e01] text-[2.125rem]" data-node-id="156:446">
                The best of both
              </p>
              <h2 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[#f9f3e8] text-[2.875rem]" data-node-id="156:447">
                Safari + Zanzibar
              </h2>
            </div>
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] not-italic relative shrink-0 text-[1.0625rem] text-[rgba(249,243,232,0.85)] w-[560px]" data-node-id="156:448">
              Watch lions in the Serengeti, then put your feet in the sand. Our Romantic Safari and Beach Escape combines both in 7 days.
            </p>
            <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0" data-node-id="156:449" data-name="Frame">
              <a href={"/safaris/7-days-romantic-safari-and-beach-escape"} className={"bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Button/Plan your trip"} >
                <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="156:451">
                  View the trip
                </p>
                <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="156:452" data-name="Frame">
                  <div className="relative shrink-0 size-[18px]" data-node-id="156:453" data-name="Frame">
                    <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                  </div>
                </div>
              </a>
              <div className="[word-break:break-word] content-stretch flex gap-[8px] items-baseline leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="156:455" data-name="Frame">
                <p className="font-[Poppins] font-normal relative shrink-0 text-[0.875rem] text-[rgba(249,243,232,0.8)]" data-node-id="156:456">
                  7 days from
                </p>
                <p className="font-[Sigmar] relative shrink-0 text-[1.75rem] text-white" data-node-id="156:457">
                  $4,800
                </p>
              </div>
            </div>
          </div>
          <div className="h-[300px] relative shrink-0 w-[380px]" data-node-id="156:458" data-name="Frame" />
        </div>
      </section>
      <section className="content-stretch flex flex-col gap-[48px] items-start overflow-clip pb-[170px] px-[100px] relative shrink-0 w-full" data-node-id="156:459" data-name="Section/Best time to visit">
        <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="156:460" data-name="Frame">
          <HeadingScriptTitle highlight="Zanzibar"
            className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[620px]"
            script="Weather"
            theme="Dark"
            title="When to visit
Zanzibar"
          />
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="156:464" data-name="Frame">
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] not-italic relative shrink-0 text-[1.0625rem] text-[rgba(42,29,19,0.75)] w-[440px]" data-node-id="156:465">
              Zanzibar is warm all year. The dry seasons are the prime time to visit, and rain in the wet months usually comes in short showers.
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="156:466" data-name="Frame">
          <div className="bg-[rgba(254,142,1,0.22)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip py-[18px] relative rounded-[20px] self-stretch" data-node-id="156:467" data-name="Month/JAN">
            <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1rem] whitespace-nowrap" data-node-id="156:468">
              JAN
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="156:469" data-name="Frame">
              <Image src={"/figma/frame14-94bbcb5923.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
          <div className="bg-[#fe8e01] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip py-[18px] relative rounded-[20px] self-stretch" data-node-id="156:472" data-name="Month/FEB">
            <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[1rem] text-white whitespace-nowrap" data-node-id="156:473">
              FEB
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="156:474" data-name="Frame">
              <Image src={"/figma/frame15-e5797a6af7.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
            <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.6875rem] text-white whitespace-nowrap" data-node-id="156:477">
              28°C
            </p>
          </div>
          <div className="bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip py-[18px] relative rounded-[20px] self-stretch" data-node-id="156:478" data-name="Month/MAR">
            <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1rem] whitespace-nowrap" data-node-id="156:479">
              MAR
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="156:480" data-name="Frame">
              <Image src={"/figma/frame2-bf46ec96bb.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
          <div className="bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip py-[18px] relative rounded-[20px] self-stretch" data-node-id="156:483" data-name="Month/APR">
            <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1rem] whitespace-nowrap" data-node-id="156:484">
              APR
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="156:485" data-name="Frame">
              <Image src={"/figma/frame2-bf46ec96bb.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
          <div className="bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip py-[18px] relative rounded-[20px] self-stretch" data-node-id="156:488" data-name="Month/MAY">
            <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1rem] whitespace-nowrap" data-node-id="156:489">
              MAY
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="156:490" data-name="Frame">
              <Image src={"/figma/frame2-bf46ec96bb.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
          <div className="bg-[rgba(254,142,1,0.22)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip py-[18px] relative rounded-[20px] self-stretch" data-node-id="156:493" data-name="Month/JUN">
            <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1rem] whitespace-nowrap" data-node-id="156:494">
              JUN
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="156:495" data-name="Frame">
              <Image src={"/figma/frame14-94bbcb5923.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
          <div className="bg-[rgba(254,142,1,0.22)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip py-[18px] relative rounded-[20px] self-stretch" data-node-id="156:498" data-name="Month/JUL">
            <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1rem] whitespace-nowrap" data-node-id="156:499">
              JUL
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="156:500" data-name="Frame">
              <Image src={"/figma/frame14-94bbcb5923.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
            <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.6875rem] whitespace-nowrap" data-node-id="156:503">
              24°C
            </p>
          </div>
          <div className="bg-[rgba(254,142,1,0.22)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip py-[18px] relative rounded-[20px] self-stretch" data-node-id="156:504" data-name="Month/AUG">
            <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1rem] whitespace-nowrap" data-node-id="156:505">
              AUG
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="156:506" data-name="Frame">
              <Image src={"/figma/frame14-94bbcb5923.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
          <div className="bg-[rgba(254,142,1,0.22)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip py-[18px] relative rounded-[20px] self-stretch" data-node-id="156:509" data-name="Month/SEP">
            <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1rem] whitespace-nowrap" data-node-id="156:510">
              SEP
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="156:511" data-name="Frame">
              <Image src={"/figma/frame14-94bbcb5923.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
          <div className="bg-[rgba(254,142,1,0.22)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip py-[18px] relative rounded-[20px] self-stretch" data-node-id="156:514" data-name="Month/OCT">
            <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1rem] whitespace-nowrap" data-node-id="156:515">
              OCT
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="156:516" data-name="Frame">
              <Image src={"/figma/frame14-94bbcb5923.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
          <div className="bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip py-[18px] relative rounded-[20px] self-stretch" data-node-id="156:519" data-name="Month/NOV">
            <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1rem] whitespace-nowrap" data-node-id="156:520">
              NOV
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="156:521" data-name="Frame">
              <Image src={"/figma/frame2-bf46ec96bb.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
          <div className="bg-[rgba(254,142,1,0.22)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px overflow-clip py-[18px] relative rounded-[20px] self-stretch" data-node-id="156:524" data-name="Month/DEC">
            <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[1rem] whitespace-nowrap" data-node-id="156:525">
              DEC
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="156:526" data-name="Frame">
              <Image src={"/figma/frame14-94bbcb5923.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="156:529" data-name="Frame">
          <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip relative" data-node-id="156:530" data-name="Frame">
            <div className="bg-[rgba(254,142,1,0.22)] relative rounded-[6px] shrink-0 size-[18px]" data-node-id="156:531" data-name="Rectangle" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px not-italic overflow-clip relative" data-node-id="156:532" data-name="Frame">
              <p className="font-[Sigmar] leading-[normal] relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="156:533">
                Dry season
              </p>
              <p className="font-[Poppins] font-normal leading-[1.5] min-w-full relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.65)] w-[min-content]" data-node-id="156:534">{`June to October & December to February`}</p>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip relative" data-node-id="156:535" data-name="Frame">
            <div className="bg-[#fe8e01] relative rounded-[6px] shrink-0 size-[18px]" data-node-id="156:536" data-name="Rectangle" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px not-italic overflow-clip relative" data-node-id="156:537" data-name="Frame">
              <p className="font-[Sigmar] leading-[normal] relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="156:538">
                Warmest month
              </p>
              <p className="font-[Poppins] font-normal leading-[1.5] min-w-full relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.65)] w-[min-content]" data-node-id="156:539">
                February, around 28°C
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip relative" data-node-id="156:540" data-name="Frame">
            <div className="bg-[rgba(254,142,1,0.22)] relative rounded-[6px] shrink-0 size-[18px]" data-node-id="156:541" data-name="Rectangle" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px not-italic overflow-clip relative" data-node-id="156:542" data-name="Frame">
              <p className="font-[Sigmar] leading-[normal] relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="156:543">
                Coolest month
              </p>
              <p className="font-[Poppins] font-normal leading-[1.5] min-w-full relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.65)] w-[min-content]" data-node-id="156:544">
                July, around 24°C
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip relative" data-node-id="156:545" data-name="Frame">
            <div className="bg-white border border-[rgba(42,29,19,0.2)] border-solid relative rounded-[6px] shrink-0 size-[18px]" data-node-id="156:546" data-name="Rectangle" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px not-italic overflow-clip relative" data-node-id="156:547" data-name="Frame">
              <p className="font-[Sigmar] leading-[normal] relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="156:548">
                Short rains
              </p>
              <p className="font-[Poppins] font-normal leading-[1.5] min-w-full relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.65)] w-[min-content]" data-node-id="156:549">{`Mid-March to May & November. Showers often last under 30 minutes`}</p>
            </div>
          </div>
        </div>
      </section>
      <div className="island-stays-band relative w-full">
        <div className="absolute contents left-[-39px] top-[3701px]" data-node-id="161:292" data-name="Dark band (giraffe) – Section/Where you'll stay">
          <div className="absolute contents left-[-39px] top-[3701px]" data-node-id="161:293" data-name="Mask group">
            <div className="absolute contents left-[22px] top-[-70.17px]" data-node-id="161:297">
              <div className="absolute bg-[#1a120b] h-[1000px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-22px_70.167px] mask-size-[1517px_947.217px] top-0 w-[1537px]" data-node-id="161:298" style={{ maskImage: `url("${imgRectangle52}")` }} />
              <div className="absolute h-[907.091px] left-[9px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-31px_-12.095px] mask-size-[1517px_947.217px] top-[82.26px] w-[1452px]" data-node-id="161:299" style={{ maskImage: `url("${imgRectangle52}")` }} data-name="Group">
                <Image src={"/figma/group-67045b8caa.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={1452} height={907} unoptimized  />
              </div>
            </div>
          </div>
        </div>
        <section className="content-stretch flex flex-col gap-[48px] items-start overflow-clip px-[100px] py-[90px] relative shrink-0 w-full" data-node-id="156:550" data-name="Section/Where you'll stay">
          <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="156:551" data-name="Frame">
            <HeadingScriptTitle highlight="stay" theme="Light"
              className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[620px]"
              script="Your island accomodation"
              title="Where you'll
  stay"
            />
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] not-italic relative shrink-0 text-[1.0625rem] text-[rgba(249,243,232,0.75)] w-[420px]" data-node-id="156:555">{`Zanzibar has something for every budget. We'll match your stay to your style and the rest of your trip.`}</p>
          </div>
          <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="156:556" data-name="Frame">
            <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px overflow-clip pb-[28px] pt-[12px] px-[12px] relative rounded-[28px]" data-node-id="156:557" data-name="Stay/Simple lodges">
              <div className="content-stretch flex h-[230px] items-end overflow-clip pb-[14px] pl-[14px] relative rounded-[20px] shrink-0 w-full" data-node-id="162:223" data-name="PHOTO SLOT – Simple lodges (TEMP – swap for a real Zanzibar stay photo)">
                <Image src={"/figma/audit-photo-slot-simple-lodges-temp-swap-for-areal-zanzibar-stay-p-aace9d5214.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={2399} height={1601} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="bg-white border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="156:558" data-name="Stamp/Simple lodges">
                  <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="156:559" data-name="Frame">
                    <div className="relative shrink-0 size-[26px]" data-node-id="156:560" data-name="Frame">
                      <Image src={"/figma/frame17-e20db1f611.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={26} height={26} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start not-italic overflow-clip px-[16px] relative shrink-0 w-full" data-node-id="162:222" data-name="Body">
                <p className="font-[Sigmar] leading-[normal] relative shrink-0 text-[#f9f3e8] text-[1.375rem] w-full" data-node-id="156:562">
                  Simple lodges
                </p>
                <p className="font-[Poppins] font-normal leading-[1.6] relative shrink-0 text-[0.9375rem] text-[rgba(249,243,232,0.75)] w-full" data-node-id="156:563">
                  Easy-going stays close to the beach, great value.
                </p>
              </div>
            </div>
            <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px overflow-clip pb-[28px] pt-[12px] px-[12px] relative rounded-[28px]" data-node-id="156:564" data-name="Stay/Bed & breakfast">
              <div className="content-stretch flex h-[230px] items-end overflow-clip pb-[14px] pl-[14px] relative rounded-[20px] shrink-0 w-full" data-node-id="162:225" data-name="PHOTO SLOT – Bed & breakfast (TEMP – swap for a real Zanzibar stay photo)">
                <Image src={"/figma/audit-photo-slot-bed-breakfast-temp-swap-for-areal-zanzibar-stay-p-81fc6faf28.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={2048} height={1366} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="bg-white border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="156:565" data-name="Stamp/Bed & breakfast">
                  <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="156:566" data-name="Frame">
                    <div className="relative shrink-0 size-[26px]" data-node-id="156:567" data-name="Frame">
                      <Image src={"/figma/frame8-d44a8808b0.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={26} height={26} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start not-italic overflow-clip px-[16px] relative shrink-0 w-full" data-node-id="162:224" data-name="Body">
                <p className="font-[Sigmar] leading-[normal] relative shrink-0 text-[#f9f3e8] text-[1.375rem] w-full" data-node-id="156:570">{`Bed & breakfast`}</p>
                <p className="font-[Poppins] font-normal leading-[1.6] relative shrink-0 text-[0.9375rem] text-[rgba(249,243,232,0.75)] w-full" data-node-id="156:571">
                  Small, friendly lodges with a personal welcome.
                </p>
              </div>
            </div>
            <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px overflow-clip pb-[28px] pt-[12px] px-[12px] relative rounded-[28px]" data-node-id="156:572" data-name="Stay/Luxury resorts">
              <div className="content-stretch flex h-[230px] items-end overflow-clip pb-[14px] pl-[14px] relative rounded-[20px] shrink-0 w-full" data-node-id="162:227" data-name="PHOTO SLOT – Luxury resorts (TEMP – swap for a real Zanzibar stay photo)">
                <Image src={"/figma/audit-photo-slot-luxury-resorts-temp-swap-for-areal-zanzibar-stay--743f67accf.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={887} height={638} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="bg-white border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="156:573" data-name="Stamp/Luxury resorts">
                  <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="156:574" data-name="Frame">
                    <div className="relative shrink-0 size-[26px]" data-node-id="156:575" data-name="Frame">
                      <Image src={"/figma/frame5-0855f3e2db.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={26} height={26} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start not-italic overflow-clip px-[16px] relative shrink-0 w-full" data-node-id="162:226" data-name="Body">
                <p className="font-[Sigmar] leading-[normal] relative shrink-0 text-[#f9f3e8] text-[1.375rem] w-full" data-node-id="156:577">
                  Luxury resorts
                </p>
                <p className="font-[Poppins] font-normal leading-[1.6] relative shrink-0 text-[0.9375rem] text-[rgba(249,243,232,0.75)] w-full" data-node-id="156:578">
                  Ocean-view resorts for a special stay or honeymoon.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Contact variant="zanzibar" />
    </div>
  );
}
