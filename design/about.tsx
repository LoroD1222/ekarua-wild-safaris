import Contact from './contact-cta';
import Link from 'next/link';
import { HeadingScriptTitle } from '../components/section-heading';
import { pageImages } from '../content/page-images';
import { Navigation } from '../components/navigation';
import Image from 'next/image';
import { safariBookingsRating } from '../components/review-marks';
import { guideExperienceYears, phone } from '../app/site';
import { zanzibarCouplePhoto } from '../content/couple-photos';

const imgRectangle52 = "/figma/rectangle52-9ec1122e6f.svg";
export default function EkaruaAboutUs() {
  return (
    <div className="bg-[#f9f3e8] content-stretch flex flex-col items-start relative size-full" data-node-id="151:159" data-name="Ekarua – About us">
      <div className="page-hero content-stretch flex flex-col gap-[120px] items-start overflow-clip pb-[180px] relative shrink-0 w-full" data-node-id="151:160" data-name="Hero">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <Image src={"/figma/hero-028312e08d.webp"} alt={pageImages['/about'].alt} className={"absolute max-w-none object-cover size-full"} width={1650} height={2200} quality={65} sizes="100vw" fetchPriority="high" preload />
          <div className="absolute inset-0" style={{ backgroundImage: "var(--hero-copy-shade), linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%), linear-gradient(90deg, rgba(42, 29, 19, 0.4) 0%, rgba(42, 29, 19, 0.4) 100%)" }} />
        </div>
        <Navigation />
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[18px] items-start not-italic overflow-clip px-[100px] relative shrink-0 w-full" data-node-id="151:182" data-name="Hero content">
          <div className="content-stretch flex gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 text-[0.875rem] whitespace-nowrap" data-node-id="151:183" data-name="Frame">
            <Link href="/" className="font-[Poppins] font-medium relative shrink-0 text-[rgba(249,243,232,0.75)]" data-node-id="151:184">
              Home
            </Link>
            <p className="font-[Poppins] font-medium relative shrink-0 text-[#fe8e01]" data-node-id="151:185">
              /
            </p>
            <p className="font-[Poppins] font-semibold relative shrink-0 text-[#f9f3e8]" data-node-id="151:186">
              About us
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:187" data-name="Frame">
            <p className="font-['Kaushan_Script'] leading-[1.2] relative shrink-0 text-[#fe8e01] text-[2.75rem]" data-node-id="151:188">{`Tanzania! The land of safari & tours`}</p>
            <h1 className="font-[Sigmar] leading-[0] relative shrink-0 text-[#f9f3e8] text-[4.5rem]" data-node-id="151:189">
              <span className="block leading-[1.02] mb-0">About Ekarua</span>{' '}
              <span className="block leading-[1.02] text-[#fe8e01]">Wild Safaris</span>
            </h1>
          </div>
          <p className="font-[Poppins] font-normal leading-[1.6] relative shrink-0 text-[1.1875rem] text-[rgba(249,243,232,0.88)] w-[560px]" data-node-id="151:190">
            Authentic, eco-friendly Tanzania safaris, planned by safari specialists in Arusha.
          </p>
        </div>
        <div className="absolute flex h-[120px] items-center justify-center left-0 top-[589px] w-[1440px]" data-node-id="151:191">
          <div className="flex-none rotate-180">
            <div className="h-[120px] relative w-[1440px]" data-name="Divider/Brush edge">
              <Image src={"/figma/divider-brush-edge-aae26c8141.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={1440} height={120} unoptimized  />
            </div>
          </div>
        </div>
      </div>
      <section className="content-stretch flex gap-[80px] items-center overflow-clip pb-[110px] pt-[60px] px-[100px] relative shrink-0 w-full" data-node-id="151:195" data-name="Section/Who we are">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px overflow-clip relative" data-node-id="151:196" data-name="Frame">
          <HeadingScriptTitle highlight="from Arusha"
            className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-full"
            script="Who we are"
            theme="Dark"
            title="Safari specialists
from Arusha"
          />
          <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.7] min-w-full not-italic relative shrink-0 text-[1.0625rem] text-[rgba(42,29,19,0.8)] w-[min-content]" data-node-id="151:200">{`We're a Tanzania safari company based in Arusha. Every trip starts with you: we listen to what you'd love to see and do, then tailor the itinerary to fit, so your safari feels personal from the first game drive to the last sunset.`}</p>
          <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.7] min-w-full not-italic relative shrink-0 text-[1.0625rem] text-[rgba(42,29,19,0.8)] w-[min-content]" data-node-id="151:201">{`Our expert guides and travel designers build custom journeys that balance adventure and relaxation. From the Serengeti and Kilimanjaro to Zanzibar's beaches, we arrange wildlife safaris, cultural tours and adventure experiences.`}</p>
          <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.7] min-w-full not-italic relative shrink-0 text-[1.0625rem] text-[rgba(42,29,19,0.8)] w-[min-content]" data-node-id="151:202">{`Whether it's a romantic getaway, a family holiday or a once-in-a-lifetime climb, we offer good prices and options from luxury lodges to budget-friendly camps.`}</p>
          <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0" data-node-id="151:203" data-name="Frame">
            <a href={"/#contact"} className={"bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Button/Plan your trip"} >
              <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="151:205">
                Plan your trip
              </p>
              <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="151:206" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="151:207" data-name="Frame">
                  <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                </div>
              </div>
            </a>
            <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:209" data-name="Frame">
              <p className="font-[Poppins] font-normal relative shrink-0 text-[0.9375rem] text-[rgba(42,29,19,0.6)]" data-node-id="151:210">
                or call
              </p>
              <a href={`tel:${phone}`} className="font-[Sigmar] relative shrink-0 text-[#2a1d13] text-[1.0625rem]" data-node-id="151:211">
                +255 741 431 612
              </a>
            </div>
          </div>
        </div>
        <div className="h-[600px] relative shrink-0 w-[540px]" data-node-id="151:212" data-name="Photo collage">
          <div className="absolute h-[500px] left-[160px] rounded-[32px] top-0 w-[380px]" data-node-id="151:213" data-name="Photo 1">
            <Image src={"/figma/photo1-259b23b925.webp"} alt={"Ekarua guide with a traveler beside a safari vehicle"} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[32px] size-full"} width={1650} height={2200} sizes="(max-width: 760px) 70vw, 380px" fetchPriority="low"  />
          </div>
          <div className="absolute border-8 border-[#f9f3e8] border-solid h-[300px] left-0 rounded-[28px] top-[290px] w-[260px]" data-node-id="151:214" data-name="Photo 2">
            <Image src={"/figma/photo2-d18613cf9c.webp"} alt={"Travelers and their safari guide in Tanzania"} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={2400} height={1803} sizes="(max-width: 760px) 70vw, 380px" fetchPriority="low"  />
          </div>
          <div className="[word-break:break-word] absolute bg-[#fe8e01] border-2 border-dashed border-white content-stretch flex flex-col gap-[2px] items-center justify-center left-[392px] not-italic overflow-clip rounded-[999px] size-[150px] text-center text-white top-[392px] whitespace-nowrap" data-node-id="151:215" data-name="Badge/Guide experience">
            <p className="font-[Sigmar] leading-none relative shrink-0 text-[1.875rem]" data-node-id="154:894">
              {guideExperienceYears}
            </p>
            <p className="font-['Kaushan_Script'] leading-none relative shrink-0 text-[1.375rem]" data-node-id="154:895">
              years of
            </p>
            <p className="font-[Poppins] font-semibold leading-[normal] relative shrink-0 text-[0.6875rem] tracking-[1.76px]" data-node-id="154:896">
              GUIDING
            </p>
          </div>
        </div>
      </section>
      <section className="content-stretch flex items-start overflow-clip pb-[110px] px-[100px] relative shrink-0 w-full" data-node-id="151:219" data-name="Section/Facts">
        <div className="bg-[#2a1d13] content-stretch flex flex-[1_0_0] items-start min-w-px overflow-clip px-[24px] py-[36px] relative rounded-[32px]" data-node-id="151:220" data-name="Frame">
          <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center justify-center min-w-px overflow-clip relative" data-node-id="151:221" data-name="Fact/Guide experience">
            <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="151:222" data-name="Stamp/Guide experience">
              <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="151:223" data-name="Frame">
                <div className="relative shrink-0 size-[26px]" data-node-id="151:224" data-name="Frame">
                  <Image src={"/figma/frame3-6124729e61.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={26} height={26} unoptimized  />
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:228" data-name="Frame">
              <p className="font-[Sigmar] max-w-full relative shrink-0 text-[#f9f3e8] text-[clamp(1.25rem,2vw,1.625rem)] whitespace-normal" data-node-id="151:229">
                <span className="whitespace-nowrap">{guideExperienceYears}</span> years
              </p>
              <p className="font-[Poppins] font-medium relative shrink-0 text-[0.8125rem] text-[rgba(249,243,232,0.7)]" data-node-id="151:230">
                Guide experience
              </p>
            </div>
          </div>
          <div className="bg-[rgba(249,243,232,0.12)] h-[70px] relative shrink-0 w-px" data-node-id="151:231" data-name="Rectangle" />
          <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center justify-center min-w-px overflow-clip relative" data-node-id="151:232" data-name="Fact/Private & tailor-made">
            <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="151:233" data-name="Stamp/Private & tailor-made">
              <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="151:234" data-name="Frame">
                <div className="relative shrink-0 size-[26px]" data-node-id="151:235" data-name="Frame">
                  <Image src={"/figma/frame5-0855f3e2db.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={26} height={26} unoptimized  />
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:237" data-name="Frame">
              <p className="font-[Sigmar] relative shrink-0 text-[#f9f3e8] text-[1.875rem]" data-node-id="151:238">
                100%
              </p>
              <p className="font-[Poppins] font-medium relative shrink-0 text-[0.8125rem] text-[rgba(249,243,232,0.7)]" data-node-id="151:239">{`Private & tailor-made`}</p>
            </div>
          </div>
          <div className="bg-[rgba(249,243,232,0.12)] h-[70px] relative shrink-0 w-px" data-node-id="151:240" data-name="Rectangle" />
          <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center justify-center min-w-px overflow-clip relative" data-node-id="151:241" data-name="Fact/Local, Tanzanian team">
            <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="151:242" data-name="Stamp/Local, Tanzanian team">
              <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="151:243" data-name="Frame">
                <div className="relative shrink-0 size-[26px]" data-node-id="151:244" data-name="Frame">
                  <Image src={"/figma/frame5-1d5068d210.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={26} height={26} unoptimized  />
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:247" data-name="Frame">
              <p className="font-[Sigmar] relative shrink-0 text-[#f9f3e8] text-[1.875rem]" data-node-id="151:248">
                Arusha
              </p>
              <p className="font-[Poppins] font-medium relative shrink-0 text-[0.8125rem] text-[rgba(249,243,232,0.7)]" data-node-id="151:249">
                Local, Tanzanian team
              </p>
            </div>
          </div>
          <div className="bg-[rgba(249,243,232,0.12)] h-[70px] relative shrink-0 w-px" data-node-id="151:250" data-name="Rectangle" />
          <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center justify-center min-w-px overflow-clip relative" data-node-id="151:251" data-name="Fact/Rated on SafariBookings">
            <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="151:252" data-name="Stamp/Rated on SafariBookings">
              <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="151:253" data-name="Frame">
                <div className="relative shrink-0 size-[26px]" data-node-id="151:254" data-name="Frame">
                  <Image src={"/figma/frame6-76bdaf2b40.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={26} height={26} unoptimized  />
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:257" data-name="Frame">
              <p className="font-[Sigmar] relative shrink-0 text-[#f9f3e8] text-[1.875rem]" data-node-id="151:258">
                {safariBookingsRating}
              </p>
              <p className="font-[Poppins] font-medium relative shrink-0 text-[0.8125rem] text-[rgba(249,243,232,0.7)]" data-node-id="151:259">
                Rated on SafariBookings
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="content-stretch flex flex-col gap-[48px] items-start overflow-clip pb-[240px] px-[100px] relative shrink-0 w-full" data-node-id="151:260" data-name="Section/What we offer">
        <div className="relative grid w-full shrink-0 grid-cols-[minmax(0,440px)] items-end gap-6 min-[921px]:grid-cols-[minmax(0,1fr)_min(46%,440px)]" data-node-id="151:261" data-name="Frame">
          <HeadingScriptTitle highlight="create"
            className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[620px]"
            script="What we do"
            theme="Dark"
            title="Journeys we
create"
          />
          <p className="w-full max-w-[440px] self-end font-[Poppins] text-[1.0625rem] leading-[1.6] text-[rgba(42,29,19,0.75)]" data-node-id="151:265">
            From game drives to summit nights, every trip is built around you, with options from luxury lodges to budget-friendly camps.
          </p>
        </div>
        <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:266" data-name="Cards">
          <a href={"/safaris?type=Wildlife"} className={"flex-[1_0_0] h-[440px] min-w-px overflow-clip relative rounded-[28px]"} data-name={"Card/Experience category"} >
            <Image src={"/figma/card-experience-category-d6274f9d32.webp"} alt="Lions beside a safari vehicle on the grassland" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 100vw, 660px"  />
            <div className="absolute inset-0" data-node-id="I151:267;100:416" style={{ backgroundImage: "var(--card-photo-shade)" }} data-name="Shade" />
            <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex items-start left-[24px] overflow-clip px-[14px] py-[8px] rounded-[999px] top-[24px]" data-node-id="I151:267;100:417" data-name="Number pill">
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-white whitespace-nowrap" data-node-id="I151:267;100:418">
                01
              </p>
            </div>
            <div className="absolute bottom-[24px] content-stretch flex gap-[16px] items-end left-[24px] overflow-clip right-[24px]" data-node-id="I151:267;100:419" data-name="Content">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px not-italic overflow-clip relative" data-node-id="I151:267;100:420" data-name="Frame">
                <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[1.625rem] text-white w-full" data-node-id="I151:267;100:421">
                  Wildlife safaris
                </h3>
                <p className="font-[Poppins] font-normal leading-[1.55] relative shrink-0 text-[0.9375rem] text-[rgba(255,255,255,0.88)] w-full" data-node-id="I151:267;100:422">
                  Game drives through the Serengeti and Ngorongoro.
                </p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="I151:267;100:423" data-name="Arrow">
                <div className="relative shrink-0 size-[20px]" data-node-id="I151:267;100:424" data-name="Frame">
                  <Image src={"/figma/frame1-670276b69e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                </div>
              </div>
            </div>
          </a>
          <a href={"/climbing"} className={"flex-[1_0_0] h-[440px] min-w-px overflow-clip relative rounded-[28px]"} data-name={"Card/Experience category"} >
            <Image src={"/figma/card-experience-category3-abb56a1e9f.webp"} alt="Climbers at the summit sign with a Tanzanian flag before sunrise" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={1536} height={2048} sizes="(max-width: 760px) 100vw, 660px"  />
            <div className="absolute inset-0" data-node-id="I151:279;100:416" style={{ backgroundImage: "var(--card-photo-shade)" }} data-name="Shade" />
            <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex items-start left-[24px] overflow-clip px-[14px] py-[8px] rounded-[999px] top-[24px]" data-node-id="I151:279;100:417" data-name="Number pill">
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-white whitespace-nowrap" data-node-id="I151:279;100:418">
                02
              </p>
            </div>
            <div className="absolute bottom-[24px] content-stretch flex gap-[16px] items-end left-[24px] overflow-clip right-[24px]" data-node-id="I151:279;100:419" data-name="Content">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px not-italic overflow-clip relative" data-node-id="I151:279;100:420" data-name="Frame">
                <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[1.625rem] text-white w-full" data-node-id="I151:279;100:421">{`Kilimanjaro & Meru`}</h3>
                <p className="font-[Poppins] font-normal leading-[1.55] relative shrink-0 text-[0.9375rem] text-[rgba(255,255,255,0.88)] w-full" data-node-id="I151:279;100:422">{`Climbs on Tanzania's great peaks.`}</p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="I151:279;100:423" data-name="Arrow">
                <div className="relative shrink-0 size-[20px]" data-node-id="I151:279;100:424" data-name="Frame">
                  <Image src={"/figma/frame1-670276b69e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                </div>
              </div>
            </div>
          </a>
          <a href={"/safaris?type=Cultural"} className={"flex-[1_0_0] h-[440px] min-w-px overflow-clip relative rounded-[28px]"} data-name={"Card/Experience category"} >
            <Image src={"/figma/card-experience-category4-f9ccf5c33d.webp"} alt="A group in red clothing gathered beneath acacia trees" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={1650} height={2200} sizes="(max-width: 760px) 100vw, 660px"  />
            <div className="absolute inset-0" data-node-id="I151:291;100:416" style={{ backgroundImage: "var(--card-photo-shade)" }} data-name="Shade" />
            <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex items-start left-[24px] overflow-clip px-[14px] py-[8px] rounded-[999px] top-[24px]" data-node-id="I151:291;100:417" data-name="Number pill">
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-white whitespace-nowrap" data-node-id="I151:291;100:418">
                03
              </p>
            </div>
            <div className="absolute bottom-[24px] content-stretch flex gap-[16px] items-end left-[24px] overflow-clip right-[24px]" data-node-id="I151:291;100:419" data-name="Content">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px not-italic overflow-clip relative" data-node-id="I151:291;100:420" data-name="Frame">
                <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[1.625rem] text-white w-full" data-node-id="I151:291;100:421">
                  Cultural tours
                </h3>
                <p className="font-[Poppins] font-normal leading-[1.55] relative shrink-0 text-[0.9375rem] text-[rgba(255,255,255,0.88)] w-full" data-node-id="I151:291;100:422">
                  Time with local communities.
                </p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="I151:291;100:423" data-name="Arrow">
                <div className="relative shrink-0 size-[20px]" data-node-id="I151:291;100:424" data-name="Frame">
                  <Image src={"/figma/frame1-670276b69e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                </div>
              </div>
            </div>
          </a>
          <a href={"/zanzibar"} className={"flex-[1_0_0] h-[440px] min-w-px overflow-clip relative rounded-[28px]"} data-name={"Card/Experience category"} >
            <Image {...zanzibarCouplePhoto} alt="A couple watching the sunset from a beach hammock" className="absolute inset-x-0 bottom-0 h-[135%] w-full max-w-none object-cover object-bottom pointer-events-none" sizes="(max-width: 760px) 100vw, 660px" />
            <div className="absolute inset-0" data-node-id="I151:303;100:416" style={{ backgroundImage: "var(--card-photo-shade)" }} data-name="Shade" />
            <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex items-start left-[24px] overflow-clip px-[14px] py-[8px] rounded-[999px] top-[24px]" data-node-id="I151:303;100:417" data-name="Number pill">
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-white whitespace-nowrap" data-node-id="I151:303;100:418">
                04
              </p>
            </div>
            <div className="absolute bottom-[24px] content-stretch flex gap-[16px] items-end left-[24px] overflow-clip right-[24px]" data-node-id="I151:303;100:419" data-name="Content">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px not-italic overflow-clip relative" data-node-id="I151:303;100:420" data-name="Frame">
                <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[1.625rem] text-white w-full" data-node-id="I151:303;100:421">
                  Zanzibar beach
                </h3>
                <p className="font-[Poppins] font-normal leading-[1.55] relative shrink-0 text-[0.9375rem] text-[rgba(255,255,255,0.88)] w-full" data-node-id="I151:303;100:422">
                  White sand to end your trip.
                </p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="I151:303;100:423" data-name="Arrow">
                <div className="relative shrink-0 size-[20px]" data-node-id="I151:303;100:424" data-name="Frame">
                  <Image src={"/figma/frame1-670276b69e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                </div>
              </div>
            </div>
          </a>
        </div>
      </section>
      <div className="absolute contents left-[-33px] top-[2598px]" data-node-id="151:381" data-name="Dark band (giraffe)">
        <div className="absolute contents left-[-33px] top-[2598px]" data-node-id="151:382" data-name="Mask group">
          <div className="absolute contents left-[22px] top-[-70.17px]" data-node-id="151:386">
            <div className="absolute bg-[#1a120b] h-[976px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-22px_70.167px] mask-size-[1517px_923.217px] top-0 w-[1537px]" data-node-id="151:387" style={{ maskImage: `url("${imgRectangle52}")` }} />
            <div className="absolute h-[907.091px] left-[9px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-31px_-12.095px] mask-size-[1517px_923.217px] top-[82.26px] w-[1452px]" data-node-id="151:388" style={{ maskImage: `url("${imgRectangle52}")` }} data-name="Group">
              <Image src={"/figma/group-fe55393659.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={1452} height={907} unoptimized  />
            </div>
          </div>
        </div>
      </div>
      <section className="content-stretch flex gap-[64px] items-center overflow-clip p-[100px] relative shrink-0 w-full" data-node-id="151:315" data-name="Section/Why travel with us">
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[480px]" data-node-id="151:316" data-name="Frame">
          <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-full" data-node-id="151:317" data-name="Heading/Script title">
            <p className="font-['Kaushan_Script'] leading-[1.1] mb-[-10px] relative shrink-0 text-[#fe8e01] text-[3.25rem] whitespace-nowrap" data-node-id="I151:317;97:262">
              Expert guides
            </p>
            <h2 className="font-[Sigmar] leading-[0] min-w-full relative shrink-0 text-[#f9f3e8] text-[3.5rem] w-[min-content]" data-node-id="I151:317;97:263">
              <span className="block leading-[1.05] mb-0">Why travel </span>
              <span className="block leading-[1.05] text-[#fe8e01]">with us?</span>
            </h2>
          </div>
          <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] not-italic relative shrink-0 text-[1.0625rem] text-[rgba(239,227,207,0.8)] w-full" data-node-id="151:318">{`We're a Tanzania safari company based in Arusha. Every trip is planned by people who live here, with honest prices and a team that answers fast.`}</p>
          <div className="h-[309px] overflow-clip relative rounded-[28px] shrink-0 w-full" data-node-id="151:319" data-name="Photo – guide with guest">
            <Image src={"/figma/photo-guide-with-guest-0c2a682b78.webp"} alt={"Travelers and their safari guide in Tanzania"} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={1656} height={2200} sizes="(max-width: 760px) 100vw, 660px"  />
            <div className="absolute backdrop-blur-[8px] bg-[rgba(42,29,19,0.55)] border border-[rgba(255,255,255,0.25)] border-solid content-stretch flex gap-[12px] items-center left-[18px] overflow-clip pl-[10px] pr-[18px] py-[10px] rounded-[999px] top-[221.5px] w-[222px]" data-node-id="151:320" data-name="Frame">
              <div className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[40px]" data-node-id="151:321" data-name="Frame">
                <div className="relative shrink-0 size-[22px]" data-node-id="151:322" data-name="Frame">
                  <Image src={"/figma/frame-f57c9100cc.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={22} height={22} unoptimized  />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:328" data-name="Frame">
                <p className="font-[Sigmar] relative shrink-0 text-[1.125rem] text-white" data-node-id="151:329">
                  {guideExperienceYears} years
                </p>
                <p className="font-[Poppins] font-medium relative shrink-0 text-[0.75rem] text-[rgba(255,255,255,0.85)]" data-node-id="151:330">
                  of guiding experience
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative" data-node-id="151:331" data-name="Frame">
          <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:332" data-name="Frame">
            <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip pb-[34px] pt-[32px] px-[32px] relative rounded-[28px] self-stretch" data-node-id="151:333" data-name="Card/Why – Expert local guides">
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:334" data-name="Frame">
                <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[76px]" data-node-id="151:335" data-name="Icon badge/guides">
                  <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[62px]" data-node-id="151:336" data-name="Frame">
                    <div className="relative shrink-0 size-[34px]" data-node-id="151:337" data-name="icon/guides">
                      <Image src={"/figma/icon-guides-530417d797.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={34} height={34} unoptimized  />
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-[Sigmar] leading-none not-italic relative shrink-0 text-[3.125rem] text-[rgba(239,227,207,0.2)] whitespace-nowrap" data-node-id="151:344" aria-hidden="true">
                  01
                </p>
              </div>
              <h3 className="[word-break:break-word] font-[Sigmar] leading-[1.15] not-italic relative shrink-0 text-[#f9f3e8] text-[1.5rem] w-full" data-node-id="151:345">
                Expert local guides
              </h3>
              <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] not-italic relative shrink-0 text-[0.9375rem] text-[rgba(239,227,207,0.8)] w-full" data-node-id="151:346">
                Guides with {guideExperienceYears} years of safari experience who know every track and season.
              </p>
            </div>
            <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip pb-[34px] pt-[32px] px-[32px] relative rounded-[28px] self-stretch" data-node-id="151:347" data-name="Card/Why – Best Price Guarantee">
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:348" data-name="Frame">
                <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[76px]" data-node-id="151:349" data-name="Icon badge/price">
                  <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[62px]" data-node-id="151:350" data-name="Frame">
                    <div className="relative shrink-0 size-[34px]" data-node-id="151:351" data-name="icon/price">
                      <Image src={"/figma/icon-price-f242bc9992.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={34} height={34} unoptimized  />
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-[Sigmar] leading-none not-italic relative shrink-0 text-[3.125rem] text-[rgba(239,227,207,0.2)] whitespace-nowrap" data-node-id="151:355" aria-hidden="true">
                  02
                </p>
              </div>
              <h3 className="[word-break:break-word] font-[Sigmar] leading-[1.15] not-italic relative shrink-0 text-[#f9f3e8] text-[1.5rem] w-full" data-node-id="151:356">
                Best Price Guarantee
              </h3>
              <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] not-italic relative shrink-0 text-[0.9375rem] text-[rgba(239,227,207,0.8)] w-full" data-node-id="151:357">
                The best available rate when you book with us, with every cost confirmed upfront.
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:358" data-name="Frame">
            <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip pb-[34px] pt-[32px] px-[32px] relative rounded-[28px] self-stretch" data-node-id="151:359" data-name="Card/Why – Easy & quick booking">
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:360" data-name="Frame">
                <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[76px]" data-node-id="151:361" data-name="Icon badge/booking">
                  <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[62px]" data-node-id="151:362" data-name="Frame">
                    <div className="relative shrink-0 size-[34px]" data-node-id="151:363" data-name="icon/booking">
                      <Image src={"/figma/icon-booking-6c533b3536.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={34} height={34} unoptimized  />
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-[Sigmar] leading-none not-italic relative shrink-0 text-[3.125rem] text-[rgba(239,227,207,0.2)] whitespace-nowrap" data-node-id="151:367" aria-hidden="true">
                  03
                </p>
              </div>
              <h3 className="[word-break:break-word] font-[Sigmar] leading-[1.15] not-italic relative shrink-0 text-[#f9f3e8] text-[1.5rem] w-full" data-node-id="151:368">{`Easy & quick booking`}</h3>
              <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] not-italic relative shrink-0 text-[0.9375rem] text-[rgba(239,227,207,0.8)] w-full" data-node-id="151:369">
                A simple website and a friendly team that replies fast, by email or phone.
              </p>
            </div>
            <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip pb-[34px] pt-[32px] px-[32px] relative rounded-[28px] self-stretch" data-node-id="151:370" data-name="Card/Why – Tailor-made itineraries">
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="151:371" data-name="Frame">
                <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[76px]" data-node-id="151:372" data-name="Icon badge/tailor">
                  <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[62px]" data-node-id="151:373" data-name="Frame">
                    <div className="relative shrink-0 size-[34px]" data-node-id="151:374" data-name="icon/tailor">
                      <Image src={"/figma/icon-tailor-84fd1531a8.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={34} height={34} unoptimized  />
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-[Sigmar] leading-none not-italic relative shrink-0 text-[3.125rem] text-[rgba(239,227,207,0.2)] whitespace-nowrap" data-node-id="151:378" aria-hidden="true">
                  04
                </p>
              </div>
              <h3 className="[word-break:break-word] font-[Sigmar] leading-[1.15] not-italic relative shrink-0 text-[#f9f3e8] text-[1.5rem] w-full" data-node-id="151:379">
                Tailor-made itineraries
              </h3>
              <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] not-italic relative shrink-0 text-[0.9375rem] text-[rgba(239,227,207,0.8)] w-full" data-node-id="151:380">
                Every trip is built around your dates, budget and the wildlife you want to see.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="content-stretch flex flex-col gap-[24px] items-center overflow-clip pb-[20px] pt-[180px] relative shrink-0 w-full" data-node-id="151:452" data-name="Section/Licensed">
        <p className="[word-break:break-word] font-['Kaushan_Script'] leading-[normal] not-italic relative shrink-0 text-[#fe8e01] text-[1.875rem] whitespace-nowrap" data-node-id="151:453">
          Registered and licensed in Tanzania
        </p>
        <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0" data-node-id="151:454" data-name="Frame">
          <div className="bg-white border border-[rgba(42,29,19,0.08)] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[10px] pr-[22px] py-[10px] relative rounded-[999px] shrink-0" data-node-id="151:455" data-name="Licence/TALA">
            <div className="bg-[#efe3cf] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="151:456" data-name="Frame">
              <div className="relative shrink-0 size-[20px]" data-node-id="151:457" data-name="Frame">
                <Image src={"/figma/frame9-4151eeae82.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:460" data-name="Frame">
              <p className="font-[Sigmar] relative shrink-0 text-[#2a1d13] text-[1.0625rem]" data-node-id="151:461">
                TALA
              </p>
              <p className="font-[Poppins] font-normal relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.6)]" data-node-id="151:462">
                Tourism licence
              </p>
            </div>
          </div>
          <div className="bg-white border border-[rgba(42,29,19,0.08)] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[10px] pr-[22px] py-[10px] relative rounded-[999px] shrink-0" data-node-id="151:463" data-name="Licence/TRA">
            <div className="bg-[#efe3cf] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="151:464" data-name="Frame">
              <div className="relative shrink-0 size-[20px]" data-node-id="151:465" data-name="Frame">
                <Image src={"/figma/frame9-4151eeae82.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:468" data-name="Frame">
              <p className="font-[Sigmar] relative shrink-0 text-[#2a1d13] text-[1.0625rem]" data-node-id="151:469">
                TRA
              </p>
              <p className="font-[Poppins] font-normal relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.6)]" data-node-id="151:470">
                Tax registered
              </p>
            </div>
          </div>
          <div className="bg-white border border-[rgba(42,29,19,0.08)] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[10px] pr-[22px] py-[10px] relative rounded-[999px] shrink-0" data-node-id="151:471" data-name="Licence/BRELA">
            <div className="bg-[#efe3cf] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="151:472" data-name="Frame">
              <div className="relative shrink-0 size-[20px]" data-node-id="151:473" data-name="Frame">
                <Image src={"/figma/frame9-4151eeae82.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="151:476" data-name="Frame">
              <p className="font-[Sigmar] relative shrink-0 text-[#2a1d13] text-[1.0625rem]" data-node-id="151:477">
                BRELA
              </p>
              <p className="font-[Poppins] font-normal relative shrink-0 text-[0.75rem] text-[rgba(42,29,19,0.6)]" data-node-id="151:478">
                Business registered
              </p>
            </div>
          </div>
        </div>
      </section>
      <Contact variant="about" />
    </div>
  );
}
