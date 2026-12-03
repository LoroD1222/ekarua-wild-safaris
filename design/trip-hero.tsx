import Link from 'next/link';
import { Navigation } from '../components/navigation';
import { InquiryLink } from '../components/inquiry';
import Image from 'next/image';
import { tripCover, tripDuration, type Itinerary, type ItineraryPhoto } from '../content/itineraries';
import { maraCover, maraHeading, maraSlug, maraSummary } from '../content/mara-river';

export default function Hero({ trip }: { trip: Itinerary }) {
  const migration = trip.slug === maraSlug;
  const cover: ItineraryPhoto = migration ? trip.cover ?? maraCover : tripCover(trip);
  const price = trip.price ? '$' + trip.price.toLocaleString('en-US') : 'On request';
  const heading = migration ? maraHeading(trip) : trip.title;
  const summary = trip.summary || (migration ? maraSummary : trip.overview[0]?.split(/(?<=[.!?])\s/)[0]);
  return (
    <div className="page-hero content-stretch flex flex-col gap-[150px] items-start pb-[150px] relative size-full" data-node-id="143:142" data-name="Hero">
      <div className="absolute inset-0 pointer-events-none">
        <Image src={cover.src} alt={cover.alt} className={"absolute max-w-none object-cover size-full"} width={2400} height={1382} sizes="100vw" fetchPriority="high" preload style={{ objectPosition: cover.position }} />
        <div className="absolute inset-0" style={{ backgroundImage: "var(--hero-copy-shade), linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%), linear-gradient(90deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0.25) 100%)" }} />
      </div>
      <Navigation logo="/figma/image34-8e54cf5cab.webp" chevron="/figma/frame-99a7e2e4ed.svg" arrow="/figma/frame1-f03e1c299c.svg" />
      <div className="content-stretch flex items-end justify-between overflow-clip px-[100px] relative shrink-0 w-full" data-node-id="143:164" data-name="Hero content">
        <div className="content-stretch flex flex-col gap-[18px] items-start overflow-clip relative shrink-0 w-[780px]" data-node-id="143:165" data-name="Left">
          <nav aria-label="Breadcrumb" className="[word-break:break-word] content-stretch flex gap-[10px] items-center leading-[normal] not-italic overflow-clip relative shrink-0 text-[0.875rem] whitespace-nowrap" data-node-id="143:166" data-name="Breadcrumb">
            <Link href={"/"} className={"font-[Poppins] font-medium relative shrink-0 text-[rgba(249,243,232,0.75)]"} data-name={""} >
              Home
            </Link>
            <p className="font-[Poppins] font-medium relative shrink-0 text-[#fe8e01]" data-node-id="143:168">
              /
            </p>
            <Link href={"/safaris"} className={"font-[Poppins] font-medium relative shrink-0 text-[rgba(249,243,232,0.75)]"} data-name={""} >
              Itineraries
            </Link>
            <p className="font-[Poppins] font-medium relative shrink-0 text-[#fe8e01]" data-node-id="143:170">
              /
            </p>
            {migration ? <p className="font-[Poppins] font-semibold relative shrink-0 text-[#f9f3e8]" data-node-id="143:171">{trip.category}</p>
              : <Link href={'/safaris?type=' + encodeURIComponent(trip.category)} className="font-[Poppins] font-semibold relative shrink-0 text-[#f9f3e8]">{trip.category}</Link>}
          </nav>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic overflow-clip relative shrink-0 w-full" data-node-id="143:172" data-name="Frame">
            <p className="font-['Kaushan_Script'] leading-[1.2] relative shrink-0 text-[#fe8e01] text-[2.75rem] whitespace-nowrap" data-node-id="143:173">
              {migration ? `${trip.category} safari` : trip.category}
            </p>
            <h1 className="font-[Sigmar] leading-[1.04] min-w-full relative shrink-0 text-[#f9f3e8] text-[4rem] w-[min-content]" data-node-id="143:174">
              {heading}
            </h1>
          </div>
          {summary && <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[1.125rem] text-[rgba(249,243,232,0.88)] w-[min-content]" data-node-id="143:175">{summary}</p>}
          <div className="hero-review-badges content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0" data-node-id="143:176" data-name="Trust signals (reviews)">
            <a href={"https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha"} className={"backdrop-blur-[8px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[8px] pr-[20px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Badge/Google reviews"} >
              <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="143:178" data-name="logo/Google">
                <div className="relative shrink-0 size-[24px]" data-node-id="143:179" data-name="Google G">
                  <Image src={"/figma/google-g-95bc71423b.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={24} height={24} unoptimized  />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="143:184" data-name="Frame">
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="143:185" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-bold leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="143:186">
                    5.0
                  </p>
                  <div className="content-stretch flex gap-[3px] items-start overflow-clip relative shrink-0" data-node-id="143:187" data-name="Stars 5">
                    <div className="relative shrink-0 size-[20px]" data-node-id="143:188" data-name="Frame">
                      <Image src={"/figma/frame2-8b1b3690aa.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="143:190" data-name="Frame">
                      <Image src={"/figma/frame2-8b1b3690aa.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="143:192" data-name="Frame">
                      <Image src={"/figma/frame2-8b1b3690aa.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="143:194" data-name="Frame">
                      <Image src={"/figma/frame2-8b1b3690aa.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="143:196" data-name="Frame">
                      <Image src={"/figma/frame2-8b1b3690aa.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-[rgba(255,255,255,0.85)] whitespace-nowrap" data-node-id="143:198">
                  Google reviews
                </p>
              </div>
            </a>
            <a href={"https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html"} className={"backdrop-blur-[8px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[8px] pr-[20px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Badge/Tripadvisor"} >
              <div className="bg-[#34e0a1] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="143:200" data-name="logo/Tripadvisor">
                <div className="relative shrink-0 size-[28px]" data-node-id="143:201" data-name="Tripadvisor owl">
                  <Image src={"/figma/tripadvisor-owl-c2a1360eeb.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={28} height={28} unoptimized  />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="143:203" data-name="Frame">
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="143:204" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-bold leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="143:205">
                    4.8
                  </p>
                  <div className="content-stretch flex gap-[3px] items-start overflow-clip relative shrink-0" data-node-id="143:206" data-name="Stars 4.8">
                    <div className="relative shrink-0 size-[20px]" data-node-id="143:207" data-name="Frame">
                      <Image src={"/figma/frame2-8b1b3690aa.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="143:209" data-name="Frame">
                      <Image src={"/figma/frame2-8b1b3690aa.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="143:211" data-name="Frame">
                      <Image src={"/figma/frame2-8b1b3690aa.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="143:213" data-name="Frame">
                      <Image src={"/figma/frame2-8b1b3690aa.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                    </div>
                    <div className="relative shrink-0 size-[20px]" data-node-id="143:215" data-name="Star 80%">
                      <div className="absolute left-0 size-[20px] top-0" data-node-id="143:216" data-name="Frame">
                        <Image src={"/figma/frame3-77a8eea5a3.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                      </div>
                      <div className="absolute h-[20px] left-0 overflow-clip top-0 w-[16px]" data-node-id="143:218" data-name="Frame">
                        <div className="absolute left-0 size-[20px] top-0" data-node-id="143:219" data-name="Frame">
                          <Image src={"/figma/frame2-8b1b3690aa.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-[rgba(255,255,255,0.85)] whitespace-nowrap" data-node-id="143:221">
                  Tripadvisor
                </p>
              </div>
            </a>
          </div>
        </div>
        <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.14)] border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[28px] relative rounded-[28px] shrink-0 w-[330px]" data-node-id="143:222" data-name="Price card">
          <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-[rgba(249,243,232,0.7)] tracking-[1.68px] whitespace-nowrap" data-node-id="143:223">
            {trip.price ? "FROM" : "PRICE"}
          </p>
          <div className="[word-break:break-word] content-stretch flex gap-[8px] items-baseline leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="143:224" data-name="Frame">
            <p className="font-[Sigmar] relative shrink-0 text-[3rem] text-white" data-node-id="143:225">
              {price}
            </p>
            <p className="font-[Poppins] font-normal relative shrink-0 text-[0.875rem] text-[rgba(249,243,232,0.8)]" data-node-id="143:226">
              {trip.price ? "per person" : ""}
            </p>
          </div>
          <div className="content-stretch flex gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="143:227" data-name="Frame">
            <div className="bg-[rgba(255,255,255,0.16)] content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="143:228" data-name="Frame">
              <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-white whitespace-nowrap" data-node-id="143:229">
                {tripDuration(trip)}
              </p>
            </div>
            {migration && <><div className="bg-[rgba(255,255,255,0.16)] content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="143:230" data-name="Frame">
              <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-white whitespace-nowrap" data-node-id="143:231">
                Private
              </p>
            </div>
            <div className="bg-[rgba(255,255,255,0.16)] content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[999px] shrink-0" data-node-id="143:232" data-name="Frame">
              <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-white whitespace-nowrap" data-node-id="143:233">
                Arusha start
              </p>
            </div></>}
          </div>
          <InquiryLink className={"bg-[#fe8e01] content-stretch flex items-center justify-between overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0 w-full"} trip={heading}>
            <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="143:235">
              Start planning
            </p>
            <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="143:236" data-name="Frame">
              <div className="relative shrink-0 size-[18px]" data-node-id="143:237" data-name="Frame">
                <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
              </div>
            </div>
          </InquiryLink>
        </div>
      </div>
      <div className="absolute flex h-[120px] items-center justify-center left-0 top-[717px] w-[1440px]" data-node-id="143:239">
        <div className="flex-none rotate-180">
          <div className="h-[120px] relative w-[1440px]" data-name="Divider/Brush edge">
            <Image src={"/figma/divider-brush-edge-673fa477f5.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={1440} height={120} unoptimized  />
          </div>
        </div>
      </div>
    </div>
  );
}
