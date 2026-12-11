import Contact from './contact-cta';
import { IslandStories } from './island-stories';
import Link from 'next/link';
import { HeadingScriptTitle } from '../components/section-heading';
import { Navigation } from '../components/navigation';
import Image from 'next/image';
import styles from './zanzibar.module.css';
import { tripCover, tripDuration, tripPrice, tripUrl, type ItineraryCard } from '../content/itineraries';
import { getItineraryCards } from '../sanity/itineraries';

const zanzibarBeach = '/figma/card-destination-zanzibar-79f83192b0.webp';
const imgRectangle52 = "/figma/rectangle52-bf31a583f5.svg";
const packageSlugs = [
  '4-days-beach-to-bush-luxury-fly-in-safari',
  '11-days-zanzibar-and-southern-national-parks',
  '12-days-northern-tanzania-safari-and-zanzibar',
];

function ZanzibarPackage({ trip }: { trip: ItineraryCard }) {
  const cover = tripCover(trip);
  return (
    <a href={tripUrl(trip)} data-name={'Card/Package – ' + trip.title}
      className="flex min-w-0 flex-1 self-stretch flex-col gap-4 overflow-clip rounded-[32px] border border-[#2a1d13]/6 bg-white p-3 pb-6 shadow-[0px_20px_44px_-10px_rgba(42,29,19,0.08)]">
      <div className="relative flex h-[270px] w-full shrink-0 items-start justify-end overflow-clip rounded-[24px] p-3.5">
        <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 400px"
          className="pointer-events-none object-cover" style={{ objectPosition: cover.position }} />
        <span className="relative rounded-full bg-[var(--cta-background)] px-3 py-2 text-xs font-semibold text-white">{tripDuration(trip)}</span>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-3.5">
        <h3 className="font-[Sigmar] text-[1.5rem] leading-[1.15] text-[var(--ink)]">{trip.title}</h3>
        <p className="text-sm leading-relaxed text-[var(--ink-body)]">{trip.destination.join(' · ')}</p>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-dashed border-[#2a1d13]/15 pt-3">
          <span className="font-semibold">{tripPrice(trip)}</span>
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#fe8e01]">
            <Image src="/figma/frame3-fc3170582e.svg" alt="" width={18} height={18} unoptimized />
          </span>
        </div>
      </div>
    </a>
  );
}

export default async function EkaruaZanzibarBeachHolidays() {
  const catalog = (await getItineraryCards()).filter(trip => trip.destination.includes('Zanzibar'));
  const packages = packageSlugs.flatMap(slug => {
    const trip = catalog.find(item => item.slug === slug);
    return trip ? [trip] : [];
  });
  const combinedTrip = packages.at(-1);
  return (
    <div className="bg-[#f9f3e8] content-stretch flex flex-col items-start relative size-full" data-node-id="156:231" data-name="Ekarua – Zanzibar beach holidays">
      <div className="page-hero content-stretch flex flex-col gap-[110px] items-start overflow-clip pb-[180px] relative shrink-0 w-full" data-node-id="156:232" data-name="Hero">
        <Image src={zanzibarBeach} alt={"Zanzibar coastline"} className={"absolute inset-0 max-w-none object-cover pointer-events-none size-full"} width={2400} height={1507} sizes="100vw" fetchPriority="high" preload />
        <div className="absolute inset-0" data-node-id="164:221" style={{ backgroundImage: "var(--hero-copy-shade), linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%), linear-gradient(90deg, rgba(42, 29, 19, 0.45) 0%, rgba(42, 29, 19, 0.45) 100%)" }} data-name="Overlay" />
        <Navigation />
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
            White sand, clear blue water and the streets of Stone Town. Spend time on the coast after safari or fly from Zanzibar to the mainland for game drives.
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
            <div className="backdrop-blur-[8px] content-stretch flex gap-[10px] h-[64px] items-center overflow-clip px-[18px] relative rounded-[999px] shrink-0" data-node-id="156:269" data-name="Weather chip">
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
            script="Safari and beach"
            theme="Dark"
            title="Zanzibar
holidays"
          />
          <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0" data-node-id="156:347" data-name="Frame">
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] not-italic relative shrink-0 text-[1.0625rem] text-[rgba(42,29,19,0.75)] w-[440px]" data-node-id="156:348">
              Compare trips that fly from Zanzibar for safari or finish with time on the island.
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
          {packages.map(trip => <ZanzibarPackage key={trip.slug} trip={trip} />)}
        </div>
      </section>
      <section className="content-stretch flex items-start overflow-clip pb-[110px] px-[100px] relative shrink-0 w-full" data-node-id="156:442" data-name="Section/Safari + beach">
        <div className={styles.safariBeach} data-node-id="156:443">
          <div className={styles.photoBlend} data-node-id="166:221" data-name="Photo blend" aria-hidden="true">
            <div className={styles.beachPhoto} data-node-id="166:222" data-name="Zanzibar photo">
              <Image src={zanzibarBeach} alt="Sailing dhows off a white-sand beach on Zanzibar" className="object-cover" fill sizes="(max-width: 760px) 68vw, 800px" />
            </div>
            <div className={styles.safariPhoto} data-node-id="166:224" data-name="Safari photo">
              <Image src="/figma/audit-safari-photo1-98ae6efefb.webp" alt="" className="object-cover" fill sizes="(max-width: 760px) 70vw, 825px" />
            </div>
          </div>
          <div className="flex w-full max-w-[560px] flex-col gap-[16px] items-start min-w-0 relative" data-node-id="156:444" data-name="Frame">
            <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="156:445" data-name="Frame">
              <p className="font-['Kaushan_Script'] leading-[1.2] relative shrink-0 text-[#fe8e01] text-[2.125rem]" data-node-id="156:446">
                The best of both
              </p>
              <h2 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[#f9f3e8] text-[2.875rem]" data-node-id="156:447">
                Safari + Zanzibar
              </h2>
            </div>
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] not-italic relative shrink-0 text-[1.0625rem] text-[rgba(249,243,232,0.85)]" data-node-id="156:448">
              Combine mainland game drives with time on the Zanzibar coast.
            </p>
            <div className="content-stretch flex flex-wrap gap-[16px] items-center relative max-w-full" data-node-id="156:449" data-name="Frame">
              <a href={combinedTrip ? tripUrl(combinedTrip) : "/safaris?destination=Zanzibar"} className={"bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Button/Plan your trip"} >
                <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="156:451">
                  {combinedTrip ? "View the trip" : "View trips"}
                </p>
                <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="156:452" data-name="Frame">
                  <div className="relative shrink-0 size-[18px]" data-node-id="156:453" data-name="Frame">
                    <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                  </div>
                </div>
              </a>
              {combinedTrip && <p className="text-sm text-[#f9f3e8]" data-node-id="156:455">
                {tripDuration(combinedTrip)} · {tripPrice(combinedTrip)}
              </p>}
            </div>
          </div>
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
                <Image src={"/figma/audit-photo-slot-simple-lodges-temp-swap-for-areal-zanzibar-stay-p-aace9d5214.webp"} alt="Shaded lodge terrace beneath overhanging trees" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={2399} height={1601} sizes="(max-width: 760px) 100vw, 660px"  />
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
                <Image src={"/figma/audit-photo-slot-bed-breakfast-temp-swap-for-areal-zanzibar-stay-p-81fc6faf28.webp"} alt="A guest room with a bed beneath a mosquito net" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={2048} height={1366} sizes="(max-width: 760px) 100vw, 660px"  />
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
                <Image src={"/figma/audit-photo-slot-luxury-resorts-temp-swap-for-areal-zanzibar-stay--743f67accf.webp"} alt="Pool and shaded seating beside a palm-lined beach" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"} width={887} height={638} sizes="(max-width: 760px) 100vw, 660px"  />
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
