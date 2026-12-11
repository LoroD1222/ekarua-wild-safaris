import { SafariBookingsMark, safariBookingsRating } from '../components/review-marks';
import Link from 'next/link';
import { pageImages } from '../content/page-images';
import { Navigation } from '../components/navigation';
import { FilterCollection, FilterTab, SortTrips, ReviewResults } from '../components/catalog';
import { Photo } from '../components/photo';
import { safariCouplePhoto, serengetiCouplePhoto, zanzibarCouplePhoto } from '../content/couple-photos';
import Image from 'next/image';

export default function EkaruaReviews() {
  return (
    <div className="bg-[#f9f3e8] content-stretch flex flex-col items-start relative size-full" data-node-id="149:156" data-name="Ekarua – Reviews">
      <div className="page-hero content-stretch flex flex-col gap-[110px] items-start overflow-clip pb-[170px] relative shrink-0 w-full" data-node-id="149:157" data-name="Hero">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <Image src={"/figma/hero-da866be338.webp"} alt={pageImages['/reviews'].alt} className={"absolute max-w-none object-cover size-full"} width={2400} height={1800} sizes="100vw" fetchPriority="high" preload />
          <div className="absolute inset-0" style={{ backgroundImage: "var(--hero-copy-shade), linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%), linear-gradient(90deg, rgba(42, 29, 19, 0.45) 0%, rgba(42, 29, 19, 0.45) 100%)" }} />
        </div>
        <Navigation />
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[20px] items-center not-italic overflow-clip relative shrink-0 w-full" data-node-id="149:179" data-name="Hero content">
          <div className="content-stretch flex gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 text-[0.875rem] whitespace-nowrap" data-node-id="149:180" data-name="Frame">
            <Link href="/" className="font-[Poppins] font-medium relative shrink-0 text-[rgba(249,243,232,0.75)]" data-node-id="149:181">
              Home
            </Link>
            <p className="font-[Poppins] font-medium relative shrink-0 text-[#fe8e01]" data-node-id="149:182">
              /
            </p>
            <p className="font-[Poppins] font-semibold relative shrink-0 text-[#f9f3e8]" data-node-id="149:183">
              Reviews
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="149:184" data-name="Frame">
            <p className="font-['Kaushan_Script'] leading-[1.2] relative shrink-0 text-[#fe8e01] text-[3rem]" data-node-id="149:185">
              Guest stories
            </p>
            <h1 className="font-[Sigmar] leading-[0] relative shrink-0 text-[#f9f3e8] text-[4.25rem]" data-node-id="149:186">
              <span className="leading-[1.05]">{`What our `}</span>
              <span className="leading-[1.05] text-[#fe8e01]">travellers say</span>
            </h1>
          </div>
          <p className="font-[Poppins] font-normal leading-[1.6] relative shrink-0 text-[1.125rem] text-[rgba(249,243,232,0.85)] text-center w-[620px]" data-node-id="149:187">{`Honest words from guests who've been on safari, climbed and explored Tanzania with us.`}</p>
        </div>
        <div className="absolute flex h-[120px] items-center justify-center left-0 top-[501px] w-[1440px]" data-node-id="149:188">
          <div className="flex-none rotate-180">
            <div className="h-[120px] relative w-[1440px]" data-name="Divider/Brush edge">
              <Image src={"/figma/divider-brush-edge-d66bb7e72e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={1440} height={120} unoptimized  />
            </div>
          </div>
        </div>
      </div>
      <FilterCollection className={"content-stretch flex flex-col gap-[40px] items-start overflow-clip pb-[120px] pt-[20px] px-[100px] relative shrink-0 w-full"} >
        <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="149:193" data-name="Ratings by platform">
          <a href="https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha" className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] gap-[18px] items-center min-w-px overflow-clip px-[24px] py-[22px] relative rounded-[28px] shadow-[0px_14px_34px_-8px_rgba(42,29,19,0.06)]" data-name="Rating/Google">
            <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[1271.454px] shrink-0 size-[56px]" data-node-id="149:195" data-name="logo/Google">
              <div className="relative shrink-0 size-[30.545px]" data-node-id="149:196" data-name="Google G">
                <Image src={"/figma/google-g-f121fa1646.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={31} height={31} unoptimized  />
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="149:201" data-name="Frame">
              <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="149:202" data-name="Frame">
                <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[2rem] whitespace-nowrap" data-node-id="149:203">
                  5.0
                </p>
                <div className="content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="149:204" data-name="Stars 5/5">
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:205" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:207" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:209" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:211" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:213" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="149:215" data-name="Frame">
                <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.7)] whitespace-nowrap" data-node-id="149:216">
                  Read on Google
                </p>
                <div className="relative shrink-0 size-[14px]" data-node-id="149:217" data-name="Frame">
                  <Image src={"/figma/frame3-1e84cb4a85.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={14} height={14} unoptimized  />
                </div>
              </div>
            </div>
          </a>
          <a href="https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html" className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] gap-[18px] items-center min-w-px overflow-clip px-[24px] py-[22px] relative rounded-[28px] shadow-[0px_14px_34px_-8px_rgba(42,29,19,0.06)]" data-name="Rating/Tripadvisor">
            <div className="bg-[#34e0a1] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[1271.454px] shrink-0 size-[56px]" data-node-id="149:221" data-name="logo/Tripadvisor">
              <div className="relative shrink-0 size-[35.636px]" data-node-id="149:222" data-name="Tripadvisor owl">
                <Image src={"/figma/tripadvisor-owl-eb1293c3e7.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={36} height={36} unoptimized  />
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="149:224" data-name="Frame">
              <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="149:225" data-name="Frame">
                <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[2rem] whitespace-nowrap" data-node-id="149:226">
                  4.8
                </p>
                <div className="content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="149:227" data-name="Stars 5/5">
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:228" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:230" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:232" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:234" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:236" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="149:238" data-name="Frame">
                <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.7)] whitespace-nowrap" data-node-id="149:239">
                  Read on Tripadvisor
                </p>
                <div className="relative shrink-0 size-[14px]" data-node-id="149:240" data-name="Frame">
                  <Image src={"/figma/frame3-1e84cb4a85.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={14} height={14} unoptimized  />
                </div>
              </div>
            </div>
          </a>
          <a href="https://www.safaribookings.com/p6833" className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] gap-[18px] items-center min-w-px overflow-clip px-[24px] py-[22px] relative rounded-[28px] shadow-[0px_14px_34px_-8px_rgba(42,29,19,0.06)]" data-name="Rating/SafariBookings">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="110:2843">
              <div className="bg-[#ea4729] col-1 content-stretch flex items-center justify-center ml-0 mt-0 overflow-clip relative rounded-[999px] row-1 size-[56px]" data-node-id="149:244" data-name="logo/SafariBookings (swap)">
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="110:2844">
                  <div className="col-1 h-[30px] ml-0 mt-0 relative row-1 w-[35.5px]" data-node-id="110:2841" data-name="image 41">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <Image src={"/figma/image41-6e78008600.webp"} alt={""} className={"absolute h-full left-[-1.43%] max-w-none top-0 w-[585.71%]"} width={480} height={70} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px overflow-clip relative" data-node-id="149:246" data-name="Frame">
              <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="149:247" data-name="Frame">
                <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[2rem] whitespace-nowrap" data-node-id="149:248">
                  {safariBookingsRating}
                </p>
                <div className="safaribookings-rating-stars content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="149:249" data-name="Stars" aria-hidden="true">
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:250" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:252" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:254" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:256" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="149:258" data-name="Frame">
                    <Image src={"/figma/frame2-fdaa279909.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="149:260" data-name="Frame">
                <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.7)] whitespace-nowrap" data-node-id="149:261">
                  Read on SafariBookings
                </p>
                <div className="relative shrink-0 size-[14px]" data-node-id="149:262" data-name="Frame">
                  <Image src={"/figma/frame3-1e84cb4a85.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={14} height={14} unoptimized  />
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="review-filters relative flex w-full shrink-0 items-center justify-between" data-node-id="149:265" data-name="Filters">
          <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="149:266" data-name="Frame">
            <FilterTab className={"bg-[#2a1d13] content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={""}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#f9f3e8] text-[0.9375rem] whitespace-nowrap" data-node-id="149:268">
                All reviews
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Safaris"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="149:270">
                Safaris
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Kilimanjaro & Meru"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="149:272">{`Kilimanjaro & Meru`}</p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Honeymoon"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="149:274">
                Honeymoon
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Family"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="149:276">
                Family
              </p>
            </FilterTab>
            <FilterTab className={"bg-white border border-[rgba(42,29,19,0.1)] border-solid content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"} category={"Zanzibar"}>
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="149:278">
                Zanzibar
              </p>
            </FilterTab>
          </div>
          <SortTrips reviews />
        </div>
        <ReviewResults moreClass="mx-auto rounded-full bg-white px-7 py-4 font-[Sigmar]" cards={[{categories:["Safaris","Family"],rating:5,content:(<div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[560px] items-start min-w-px overflow-clip p-[12px] relative rounded-[28px]" data-node-id="149:286" data-name="Card/Review – John K">
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="150:188" data-name="Photos (TEMP – swap for this guest's own photos, with permission)">
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo-8d0fe69398.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo-8d0fe69398.webp"} alt="Two safari vehicles parked under a tree" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={1650} height={2200} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo1-92f6220992.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo1-92f6220992.webp"} alt="Travelers gathered beside a safari vehicle under an acacia tree" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pb-[16px] pt-[8px] px-[16px] relative w-full" data-node-id="150:187" data-name="Body">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="149:287" data-name="Frame">
                  <div className="content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="149:288" data-name="Stars 5/5">
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:289" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:291" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:293" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:295" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:297" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="149:299" data-name="Source">
                    <div className="bg-[#34e0a1] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[544.909px] shrink-0 size-[24px]" data-node-id="149:300" data-name="logo/Tripadvisor">
                      <div className="relative shrink-0 size-[15.273px]" data-node-id="149:301" data-name="Tripadvisor owl">
                        <Image src={"/figma/tripadvisor-owl1-f79440b87c.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.55)] whitespace-nowrap" data-node-id="149:303">
                      Tripadvisor
                    </p>
                  </div>
                </div>
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.18] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.25rem] w-[min-content]" data-node-id="149:304">
                  “Best happy 60s birthday safari”
                </h2>
                <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] min-w-full not-italic relative shrink-0 text-[0.9375rem] text-[rgba(42,29,19,0.7)] w-[min-content]" data-node-id="149:305">{`A five-day family safari to celebrate Mom's 60th, with praise for Victor and the team's hospitality and attention to detail.`}</p>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="149:306" data-name="Trip tag">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[0.75rem] whitespace-nowrap" data-node-id="149:307">
                    Family · 5 days
                  </p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="149:308" data-name="Spacer" />
                <div className="h-0 relative shrink-0 w-full" data-node-id="149:309" data-name="Line">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <Image src={"/figma/line-6a32b18d7b.svg"} alt={""} className={"block max-w-none size-full"} width={339} height={1} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="149:310" data-name="Guest">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="149:311" data-name="Frame">
                    <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="149:312">
                      J
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0" data-node-id="149:313" data-name="Frame">
                    <p className="font-[Poppins] font-semibold relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="149:314">
                      John K
                    </p>
                    <p className="font-[Poppins] font-normal relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.55)] whitespace-pre" data-node-id="149:315">{`Brazil  ·  Oct 2026`}</p>
                  </div>
                </div>
              </div>
            </div>)},
{categories:["Safaris","Honeymoon"],rating:5,content:(<div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[560px] items-start min-w-px overflow-clip p-[12px] relative rounded-[28px]" data-node-id="149:316" data-name="Card/Review – Aaron McVay">
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="150:192" data-name="Photos (TEMP – swap for this guest's own photos, with permission)">
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={safariCouplePhoto.src} label={"Tanzania safari photo"}>
                  <Image {...safariCouplePhoto} alt="Two travelers beside a welcome sign" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low" />
                </Photo>
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={serengetiCouplePhoto.src} label={"Tanzania safari photo"}>
                  <Image {...serengetiCouplePhoto} alt="Two visitors walking under a Serengeti entrance sign" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low" />
                </Photo>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pb-[16px] pt-[8px] px-[16px] relative w-full" data-node-id="150:191" data-name="Body">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="149:317" data-name="Frame">
                  <div className="content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="149:318" data-name="Stars 5/5">
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:319" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:321" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:323" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:325" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:327" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="149:329" data-name="Source">
                    <div className="bg-[#34e0a1] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[544.909px] shrink-0 size-[24px]" data-node-id="149:330" data-name="logo/Tripadvisor">
                      <div className="relative shrink-0 size-[15.273px]" data-node-id="149:331" data-name="Tripadvisor owl">
                        <Image src={"/figma/tripadvisor-owl1-f79440b87c.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.55)] whitespace-nowrap" data-node-id="149:333">
                      Tripadvisor
                    </p>
                  </div>
                </div>
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.18] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.25rem] w-[min-content]" data-node-id="149:334">
                  “Best honeymoon experience!”
                </h2>
                <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] min-w-full not-italic relative shrink-0 text-[0.9375rem] text-[rgba(42,29,19,0.7)] w-[min-content]" data-node-id="149:335">
                  An unforgettable honeymoon safari, with a brilliant guide who was flexible with the itinerary.
                </p>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="149:336" data-name="Trip tag">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[0.75rem] whitespace-nowrap" data-node-id="149:337">
                    Honeymoon
                  </p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="149:338" data-name="Spacer" />
                <div className="h-0 relative shrink-0 w-full" data-node-id="149:339" data-name="Line">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <Image src={"/figma/line1-29b99106ee.svg"} alt={""} className={"block max-w-none size-full"} width={339} height={1} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="149:340" data-name="Guest">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="149:341" data-name="Frame">
                    <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="149:342">
                      A
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0" data-node-id="149:343" data-name="Frame">
                    <p className="font-[Poppins] font-semibold relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="149:344">
                      Aaron McVay
                    </p>
                    <p className="font-[Poppins] font-normal relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.55)] whitespace-pre" data-node-id="149:345">{`United Kingdom  ·  Oct 2026`}</p>
                  </div>
                </div>
              </div>
            </div>)},
{categories:["Safaris","Kilimanjaro & Meru"],rating:5,content:(<div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[560px] items-start min-w-px overflow-clip p-[12px] relative rounded-[28px]" data-node-id="149:346" data-name="Card/Review – Sammy L">
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="150:196" data-name="Photos (TEMP – swap for this guest's own photos, with permission)">
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo4-fc8f1818b6.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo4-fc8f1818b6.webp"} alt="A guide beside the raised roof of a safari vehicle" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={1656} height={2200} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo5-a41c5d2b19.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo5-a41c5d2b19.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={1650} height={2200} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pb-[16px] pt-[8px] px-[16px] relative w-full" data-node-id="150:195" data-name="Body">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="149:347" data-name="Frame">
                  <div className="content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="149:348" data-name="Stars 5/5">
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:349" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:351" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:353" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:355" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:357" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="149:359" data-name="Source">
                    <div className="bg-[#34e0a1] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[544.909px] shrink-0 size-[24px]" data-node-id="149:360" data-name="logo/Tripadvisor">
                      <div className="relative shrink-0 size-[15.273px]" data-node-id="149:361" data-name="Tripadvisor owl">
                        <Image src={"/figma/tripadvisor-owl1-f79440b87c.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.55)] whitespace-nowrap" data-node-id="149:363">
                      Tripadvisor
                    </p>
                  </div>
                </div>
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.18] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.25rem] w-[min-content]" data-node-id="149:364">
                  “Adventure in Tanzania”
                </h2>
                <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] min-w-full not-italic relative shrink-0 text-[0.9375rem] text-[rgba(42,29,19,0.7)] w-[min-content]" data-node-id="149:365">
                  A three-day safari and a four-day Mount Meru hike with a friend, with pickups and everything in between handled.
                </p>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="149:366" data-name="Trip tag">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[0.75rem] whitespace-nowrap" data-node-id="149:367">
                    Safari + Mount Meru
                  </p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="149:368" data-name="Spacer" />
                <div className="h-0 relative shrink-0 w-full" data-node-id="149:369" data-name="Line">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <Image src={"/figma/line1-29b99106ee.svg"} alt={""} className={"block max-w-none size-full"} width={339} height={1} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="149:370" data-name="Guest">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="149:371" data-name="Frame">
                    <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="149:372">
                      S
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="149:373" data-name="Frame">
                    <p className="font-[Poppins] font-semibold relative shrink-0 text-[#2a1d13] text-[0.9375rem]" data-node-id="149:374">
                      Sammy L
                    </p>
                    <p className="font-[Poppins] font-normal relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.55)]" data-node-id="149:375">
                      Sep 2026
                    </p>
                  </div>
                </div>
              </div>
            </div>)},
{categories:["Safaris","Zanzibar"],rating:5,content:(<div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[584px] items-start min-w-px overflow-clip p-[12px] relative rounded-[28px]" data-node-id="149:377" data-name="Card/Review – Michael M">
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="150:200" data-name="Photos (TEMP – swap for this guest's own photos, with permission)">
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo6-a08e55fb30.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo6-a08e55fb30.webp"} alt="Two travelers sitting together on a safari vehicle" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={1650} height={2200} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={zanzibarCouplePhoto.src} label={"Tanzania safari photo"}>
                  <Image {...zanzibarCouplePhoto} alt="A couple watching the sunset from a beach hammock" className="absolute inset-0 max-w-none object-cover object-bottom pointer-events-none rounded-[20px] size-full" sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low" />
                </Photo>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pb-[16px] pt-[8px] px-[16px] relative w-full" data-node-id="150:199" data-name="Body">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="149:378" data-name="Frame">
                  <div className="content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="149:379" data-name="Stars 5/5">
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:380" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:382" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:384" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:386" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:388" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="149:390" data-name="Source">
                    <div className="bg-[#34e0a1] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[544.909px] shrink-0 size-[24px]" data-node-id="149:391" data-name="logo/Tripadvisor">
                      <div className="relative shrink-0 size-[15.273px]" data-node-id="149:392" data-name="Tripadvisor owl">
                        <Image src={"/figma/tripadvisor-owl1-f79440b87c.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.55)] whitespace-nowrap" data-node-id="149:394">
                      Tripadvisor
                    </p>
                  </div>
                </div>
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.18] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.25rem] w-[min-content]" data-node-id="149:395">
                  “Unexpected safari and Zanzibar Beach Experience”
                </h2>
                <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] min-w-full not-italic relative shrink-0 text-[0.9375rem] text-[rgba(42,29,19,0.7)] w-[min-content]" data-node-id="149:396">{`Four days on safari followed by four days relaxing on Zanzibar's beaches.`}</p>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="149:397" data-name="Trip tag">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[0.75rem] whitespace-nowrap" data-node-id="149:398">
                    Safari + Zanzibar · 8 days
                  </p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="149:399" data-name="Spacer" />
                <div className="h-0 relative shrink-0 w-full" data-node-id="149:400" data-name="Line">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <Image src={"/figma/line-6a32b18d7b.svg"} alt={""} className={"block max-w-none size-full"} width={339} height={1} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="149:401" data-name="Guest">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="149:402" data-name="Frame">
                    <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="149:403">
                      M
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0" data-node-id="149:404" data-name="Frame">
                    <p className="font-[Poppins] font-semibold relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="149:405">
                      Michael M
                    </p>
                    <p className="font-[Poppins] font-normal relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.55)] whitespace-pre" data-node-id="149:406">{`Arusha, Tanzania  ·  Sep 2026`}</p>
                  </div>
                </div>
              </div>
            </div>)},
{categories:["Safaris","Family"],rating:5,content:(<div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[584px] items-start min-w-px overflow-clip p-[12px] relative rounded-[28px]" data-node-id="149:407" data-name="Card/Review – Suzy G">
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="150:204" data-name="Photos (TEMP – swap for this guest's own photos, with permission)">
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/card-destination-serengeti-b77f6bb0e7.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/card-destination-serengeti-b77f6bb0e7.webp"} alt="Lions resting beside a safari vehicle on the plains" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo1-4e4308144c.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo1-4e4308144c.webp"} alt="Guests having a picnic with hills in the distance" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={1656} height={2200} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pb-[16px] pt-[8px] px-[16px] relative w-full" data-node-id="150:203" data-name="Body">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="149:408" data-name="Frame">
                  <div className="content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="149:409" data-name="Stars 5/5">
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:410" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:412" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:414" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:416" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:418" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="149:420" data-name="Source">
                    <div className="bg-[#34e0a1] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[544.909px] shrink-0 size-[24px]" data-node-id="149:421" data-name="logo/Tripadvisor">
                      <div className="relative shrink-0 size-[15.273px]" data-node-id="149:422" data-name="Tripadvisor owl">
                        <Image src={"/figma/tripadvisor-owl1-f79440b87c.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.55)] whitespace-nowrap" data-node-id="149:424">
                      Tripadvisor
                    </p>
                  </div>
                </div>
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.18] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.25rem] w-[min-content]" data-node-id="149:425">
                  “Fantastic 6-Day Family Safari Experience!”
                </h2>
                <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] min-w-full not-italic relative shrink-0 text-[0.9375rem] text-[rgba(42,29,19,0.7)] w-[min-content]" data-node-id="149:426">
                  A six-day family safari in June. Everything was well organized, with a friendly, knowledgeable guide.
                </p>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="149:427" data-name="Trip tag">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[0.75rem] whitespace-nowrap" data-node-id="149:428">
                    Family · 6 days
                  </p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="149:429" data-name="Spacer" />
                <div className="h-0 relative shrink-0 w-full" data-node-id="149:430" data-name="Line">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <Image src={"/figma/line1-29b99106ee.svg"} alt={""} className={"block max-w-none size-full"} width={339} height={1} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="149:431" data-name="Guest">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="149:432" data-name="Frame">
                    <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="149:433">
                      S
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="149:434" data-name="Frame">
                    <p className="font-[Poppins] font-semibold relative shrink-0 text-[#2a1d13] text-[0.9375rem]" data-node-id="149:435">
                      Suzy G
                    </p>
                    <p className="font-[Poppins] font-normal relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.55)]" data-node-id="149:436">
                      Jun 2026
                    </p>
                  </div>
                </div>
              </div>
            </div>)},
{categories:["Safaris"],rating:5,content:(<div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[584px] items-start min-w-px overflow-clip p-[12px] relative rounded-[28px]" data-node-id="149:437" data-name="Card/Review – Biagio F">
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="150:208" data-name="Photos (TEMP – swap for this guest's own photos, with permission)">
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo1-64172186c4.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo1-64172186c4.webp"} alt="Lions gathered beside a safari vehicle in the grass" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo11-6dbaf77351.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo11-6dbaf77351.webp"} alt="Rear of a safari vehicle beside lions on open grassland" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pb-[16px] pt-[8px] px-[16px] relative w-full" data-node-id="150:207" data-name="Body">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="149:438" data-name="Frame">
                  <div className="content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="149:439" data-name="Stars 5/5">
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:440" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:442" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:444" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:446" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:448" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="149:450" data-name="Source">
                    <div className="bg-[#34e0a1] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[544.909px] shrink-0 size-[24px]" data-node-id="149:451" data-name="logo/Tripadvisor">
                      <div className="relative shrink-0 size-[15.273px]" data-node-id="149:452" data-name="Tripadvisor owl">
                        <Image src={"/figma/tripadvisor-owl1-f79440b87c.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.55)] whitespace-nowrap" data-node-id="149:454">
                      Tripadvisor
                    </p>
                  </div>
                </div>
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.18] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.25rem] w-[min-content]" data-node-id="149:455">
                  “Our 7 day unforgettable wildlife encounters was fantastic”
                </h2>
                <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] min-w-full not-italic relative shrink-0 text-[0.9375rem] text-[rgba(42,29,19,0.7)] w-[min-content]" data-node-id="149:456">
                  A seven-day Serengeti and Ngorongoro fly-in safari, with a guide who changed the route to follow the wildlife.
                </p>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="149:457" data-name="Trip tag">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[0.75rem] whitespace-nowrap" data-node-id="149:458">
                    Fly-in safari · 7 days
                  </p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="149:459" data-name="Spacer" />
                <div className="h-0 relative shrink-0 w-full" data-node-id="149:460" data-name="Line">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <Image src={"/figma/line1-29b99106ee.svg"} alt={""} className={"block max-w-none size-full"} width={339} height={1} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="149:461" data-name="Guest">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="149:462" data-name="Frame">
                    <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="149:463">
                      B
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="149:464" data-name="Frame">
                    <p className="font-[Poppins] font-semibold relative shrink-0 text-[#2a1d13] text-[0.9375rem]" data-node-id="149:465">
                      Biagio F
                    </p>
                    <p className="font-[Poppins] font-normal relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.55)]" data-node-id="149:466">
                      Jun 2026
                    </p>
                  </div>
                </div>
              </div>
            </div>)},
{categories:["Safaris"],rating:5,content:(<div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[584px] items-start min-w-px overflow-clip p-[12px] relative rounded-[28px]" data-node-id="149:468" data-name="Card/Review – Edmund T">
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="150:212" data-name="Photos (TEMP – swap for this guest's own photos, with permission)">
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/card-itinerary-tanzanias-iconic-safari-circuit-ffbb0317d8.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/card-itinerary-tanzanias-iconic-safari-circuit-ffbb0317d8.webp"} alt="A safari vehicle waiting at a park entrance" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={2400} height={1807} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo13-85b18b6d4d.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo13-85b18b6d4d.webp"} alt="A safari vehicle stopped beside a group of lions" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pb-[16px] pt-[8px] px-[16px] relative w-full" data-node-id="150:211" data-name="Body">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="149:469" data-name="Frame">
                  <div className="content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="149:470" data-name="Stars 5/5">
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:471" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:473" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:475" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:477" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:479" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="149:481" data-name="Source">
                    <div className="bg-[#34e0a1] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[544.909px] shrink-0 size-[24px]" data-node-id="149:482" data-name="logo/Tripadvisor">
                      <div className="relative shrink-0 size-[15.273px]" data-node-id="149:483" data-name="Tripadvisor owl">
                        <Image src={"/figma/tripadvisor-owl1-f79440b87c.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.55)] whitespace-nowrap" data-node-id="149:485">
                      Tripadvisor
                    </p>
                  </div>
                </div>
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.18] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.25rem] w-[min-content]" data-node-id="149:486">{`“Our 3 day Serengeti & Ngorongoro classic safari great experience”`}</h2>
                <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] min-w-full not-italic relative shrink-0 text-[0.9375rem] text-[rgba(42,29,19,0.7)] w-[min-content]" data-node-id="149:487">
                  A three-day safari to the Serengeti and Ngorongoro Crater. Well organized, with great hospitality.
                </p>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="149:488" data-name="Trip tag">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[0.75rem] whitespace-nowrap" data-node-id="149:489">
                    Safari · 3 days
                  </p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="149:490" data-name="Spacer" />
                <div className="h-0 relative shrink-0 w-full" data-node-id="149:491" data-name="Line">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <Image src={"/figma/line-6a32b18d7b.svg"} alt={""} className={"block max-w-none size-full"} width={339} height={1} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="149:492" data-name="Guest">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="149:493" data-name="Frame">
                    <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="149:494">
                      E
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="149:495" data-name="Frame">
                    <p className="font-[Poppins] font-semibold relative shrink-0 text-[#2a1d13] text-[0.9375rem]" data-node-id="149:496">
                      Edmund T
                    </p>
                    <p className="font-[Poppins] font-normal relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.55)]" data-node-id="149:497">
                      Apr 2026
                    </p>
                  </div>
                </div>
              </div>
            </div>)},
{categories:["Safaris","Family"],rating:5,content:(<div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[584px] items-start min-w-px overflow-clip p-[12px] relative rounded-[28px]" data-node-id="149:498" data-name="Card/Review – elly m">
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="150:216" data-name="Photos (TEMP – swap for this guest's own photos, with permission)">
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo14-0f8834a8d2.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo14-0f8834a8d2.webp"} alt="Visitors walking together on a dry trail" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={1656} height={2200} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo15-02d379d5a2.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo15-02d379d5a2.webp"} alt="Travelers standing together outdoors in the sunshine" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={1656} height={2200} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pb-[16px] pt-[8px] px-[16px] relative w-full" data-node-id="150:215" data-name="Body">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="149:499" data-name="Frame">
                  <div className="content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="149:500" data-name="Stars 5/5">
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:501" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:503" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:505" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:507" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:509" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="149:511" data-name="Source">
                    <div className="bg-[#34e0a1] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[544.909px] shrink-0 size-[24px]" data-node-id="149:512" data-name="logo/Tripadvisor">
                      <div className="relative shrink-0 size-[15.273px]" data-node-id="149:513" data-name="Tripadvisor owl">
                        <Image src={"/figma/tripadvisor-owl1-f79440b87c.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.55)] whitespace-nowrap" data-node-id="149:515">
                      Tripadvisor
                    </p>
                  </div>
                </div>
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.18] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.25rem] w-[min-content]" data-node-id="149:516">
                  “More than expectation adventure”
                </h2>
                <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] min-w-full not-italic relative shrink-0 text-[0.9375rem] text-[rgba(42,29,19,0.7)] w-[min-content]" data-node-id="149:517">
                  A four-day family safari that felt easy from the start, with a guide who kept the kids safe and entertained.
                </p>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="149:518" data-name="Trip tag">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[0.75rem] whitespace-nowrap" data-node-id="149:519">
                    Family · 4 days
                  </p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="149:520" data-name="Spacer" />
                <div className="h-0 relative shrink-0 w-full" data-node-id="149:521" data-name="Line">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <Image src={"/figma/line1-29b99106ee.svg"} alt={""} className={"block max-w-none size-full"} width={339} height={1} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="149:522" data-name="Guest">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="149:523" data-name="Frame">
                    <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="149:524">
                      E
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="149:525" data-name="Frame">
                    <p className="font-[Poppins] font-semibold relative shrink-0 text-[#2a1d13] text-[0.9375rem]" data-node-id="149:526">
                      elly m
                    </p>
                    <p className="font-[Poppins] font-normal relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.55)]" data-node-id="149:527">
                      Feb 2026
                    </p>
                  </div>
                </div>
              </div>
            </div>)},
{categories:["Safaris"],rating:5,content:(<div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[584px] items-start min-w-px overflow-clip p-[12px] relative rounded-[28px]" data-node-id="149:528" data-name="Card/Review – Keith">
              <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="150:220" data-name="Photos (TEMP – swap for this guest's own photos, with permission)">
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo2-07abf0b5f8.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo2-07abf0b5f8.webp"} alt="Travelers gathered at an outdoor safari stop" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={2400} height={1807} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
                <Photo className={"flex-[1_0_0] h-[180px] min-w-px relative rounded-[20px]"} src={"/figma/photo3-1b40720302.webp"} label={"Tanzania safari photo"}>
                  <Image src={"/figma/photo3-1b40720302.webp"} alt="Guests sharing a meal outdoors under trees" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={2400} height={1807} sizes="(max-width: 760px) 44vw, 185px" fetchPriority="low"  />
                </Photo>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pb-[16px] pt-[8px] px-[16px] relative w-full" data-node-id="150:219" data-name="Body">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="149:529" data-name="Frame">
                  <div className="content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="149:530" data-name="Stars 5/5">
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:531" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:533" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:535" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:537" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[18px]" data-node-id="149:539" data-name="Frame">
                      <Image src={"/figma/frame5-ee707a69cf.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="149:541" data-name="Source">
                    <div className="bg-[#ea4729] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[24px]" data-node-id="149:542" data-name="logo/SafariBookings (swap)">
                      <SafariBookingsMark />
                    </div>
                    <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.55)] whitespace-nowrap" data-node-id="149:544">
                      SafariBookings
                    </p>
                  </div>
                </div>
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.18] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.25rem] w-[min-content]" data-node-id="149:545">{`“Incredible & Friendly”`}</h2>
                <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] min-w-full not-italic relative shrink-0 text-[0.9375rem] text-[rgba(42,29,19,0.7)] w-[min-content]" data-node-id="149:546">
                  A five-day joining safari, well organized from start to finish. It felt like travelling with friends.
                </p>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="149:547" data-name="Trip tag">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[0.75rem] whitespace-nowrap" data-node-id="149:548">
                    Joining safari · 5 days
                  </p>
                </div>
                <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="149:549" data-name="Spacer" />
                <div className="h-0 relative shrink-0 w-full" data-node-id="149:550" data-name="Line">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <Image src={"/figma/line1-29b99106ee.svg"} alt={""} className={"block max-w-none size-full"} width={339} height={1} unoptimized  />
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="149:551" data-name="Guest">
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="149:552" data-name="Frame">
                    <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="149:553">
                      K
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="149:554" data-name="Frame">
                    <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.9375rem] whitespace-nowrap" data-node-id="149:555">
                      Keith
                    </p>
                  </div>
                </div>
              </div>
            </div>)}]} />
        
        <div className="bg-[#2a1d13] content-stretch flex items-center justify-between overflow-clip px-[44px] py-[36px] relative rounded-[32px] shrink-0 w-full" data-node-id="149:561" data-name="Write a review">
          <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="149:562" data-name="Frame">
            <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-4px] relative shrink-0 text-[#fe8e01] text-[1.875rem]" data-node-id="149:563">
              Travelled with us?
            </p>
            <h2 className="font-[Sigmar] leading-[normal] relative shrink-0 text-[#f9f3e8] text-[2rem]" data-node-id="149:564">{`We'd love to hear your story`}</h2>
          </div>
          <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0" data-node-id="149:565" data-name="Frame">
            <a href={"https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html"} className={"bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.25)] border-solid content-stretch flex gap-[10px] items-center overflow-clip pl-[10px] pr-[22px] py-[10px] relative rounded-[999px] shrink-0"} data-name={"Button/Review on Tripadvisor"} >
              <div className="bg-[#34e0a1] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[817.364px] shrink-0 size-[36px]" data-node-id="149:567" data-name="logo/Tripadvisor">
                <div className="relative shrink-0 size-[22.909px]" data-node-id="149:568" data-name="Tripadvisor owl">
                  <Image src={"/figma/tripadvisor-owl2-c1ff56aaaa.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={23} height={23} unoptimized  />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[0.9375rem] text-white whitespace-nowrap" data-node-id="149:570">
                Review on Tripadvisor
              </p>
            </a>
            <a href={"https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha"} className={"bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.25)] border-solid content-stretch flex gap-[10px] items-center overflow-clip pl-[10px] pr-[22px] py-[10px] relative rounded-[999px] shrink-0"} data-name={"Button/Review on Google"} >
              <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[817.364px] shrink-0 size-[36px]" data-node-id="149:572" data-name="logo/Google">
                <div className="relative shrink-0 size-[19.636px]" data-node-id="149:573" data-name="Google G">
                  <Image src={"/figma/google-g1-7d3b9fff3a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                </div>
              </div>
              <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[0.9375rem] text-white whitespace-nowrap" data-node-id="149:578">
                Review on Google
              </p>
            </a>
          </div>
        </div>
      </FilterCollection>
    </div>
  );
}
