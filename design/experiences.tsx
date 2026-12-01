import { HeadingScriptTitle } from '../components/section-heading';
import { Carousel, CarouselProgress, CarouselViewport, CarouselDirection } from '../components/carousel';
import Image from 'next/image';

export default function SectionExperiences() {
  return (
    <Carousel className={"content-stretch flex flex-col gap-[48px] items-start px-[100px] py-[40px] relative w-full"} id="experiences">
      <div className="content-stretch flex gap-[80px] items-center overflow-clip relative shrink-0 w-full" data-node-id="98:290" data-name="Frame">
        <HeadingScriptTitle highlight="experience" className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px not-italic relative" script="Choose your" title="Safari experience" />
        <div className="content-stretch flex flex-col items-end overflow-clip relative shrink-0 w-[635px]" data-node-id="98:294" data-name="Frame">
          <a href={"/safaris"} className={"bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Button/Plan your trip"} >
            <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[18px] text-white whitespace-nowrap" data-node-id="98:297">
              View all experiences
            </p>
            <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="98:298" data-name="Frame">
              <div className="relative shrink-0 size-[18px]" data-node-id="98:299" data-name="Frame">
                <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
              </div>
            </div>
          </a>
        </div>
      </div>
      <CarouselViewport className="content-stretch flex items-start overflow-clip relative shrink-0 w-full">
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0" data-node-id="99:416" data-name="Slider track (slides left)">
          <a href={"/safaris?type=Wildlife"} className={"h-[460px] overflow-clip relative rounded-[28px] shrink-0 w-[397px]"} data-name={"Card/Experience category"} >
            <Image src={"/figma/card-experience-category-d6274f9d32.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 100vw, 660px"  />
            <div className="absolute inset-0" data-node-id="I100:427;100:416" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} data-name="Shade" />
            <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex items-start left-[24px] overflow-clip px-[14px] py-[8px] rounded-[999px] top-[24px]" data-node-id="I100:427;100:417" data-name="Number pill">
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="I100:427;100:418">
                01
              </p>
            </div>
            <div className="absolute bottom-[24px] content-stretch flex gap-[16px] items-end left-[24px] overflow-clip right-[24px]" data-node-id="I100:427;100:419" data-name="Content">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px not-italic overflow-clip relative" data-node-id="I100:427;100:420" data-name="Frame">
                <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[32px] text-white w-full" data-node-id="I100:427;100:421">
                  Wildlife Safaris
                </h3>
                <p className="font-[Poppins] font-normal leading-[1.55] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.88)] w-full" data-node-id="I100:427;100:422">{`Game drives through Tanzania's great parks.`}</p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="I100:427;100:423" data-name="Arrow">
                <div className="relative shrink-0 size-[20px]" data-node-id="I100:427;100:424" data-name="Frame">
                  <Image src={"/figma/frame1-670276b69e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                </div>
              </div>
            </div>
          </a>
          <a href={"/safaris?type=Great+Migration"} className={"h-[460px] overflow-clip relative rounded-[28px] shrink-0 w-[397px]"} data-name={"Card/Experience category"} >
            <Image src={"/figma/card-experience-category1-8a108cdf4c.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={2400} height={1807} sizes="(max-width: 760px) 100vw, 660px"  />
            <Image src={"/figma/card-experience-category2-a2e381dfdf.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none size-full"} width={2400} height={1390} sizes="(max-width: 760px) 100vw, 660px"  />
            <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex items-start left-[24px] overflow-clip px-[14px] py-[8px] rounded-[999px] top-[24px]" data-node-id="I100:439;100:417" data-name="Number pill">
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="I100:439;100:418">
                02
              </p>
            </div>
            <div className="absolute bottom-[24px] content-stretch flex gap-[16px] items-end left-[24px] overflow-clip right-[24px]" data-node-id="I100:439;100:419" data-name="Content">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px not-italic overflow-clip relative" data-node-id="I100:439;100:420" data-name="Frame">
                <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[32px] text-white w-full" data-node-id="I100:439;100:421">
                  Great Migration
                </h3>
                <p className="font-[Poppins] font-normal leading-[1.55] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.88)] w-full" data-node-id="I100:439;100:422">
                  Millions of wildebeest on the move.
                </p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="I100:439;100:423" data-name="Arrow">
                <div className="relative shrink-0 size-[20px]" data-node-id="I100:439;100:424" data-name="Frame">
                  <Image src={"/figma/frame1-670276b69e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                </div>
              </div>
            </div>
          </a>
          <a href={"/climbing"} className={"h-[460px] overflow-clip relative rounded-[28px] shrink-0 w-[397px]"} data-name={"Card/Experience category"} >
            <Image src={"/figma/card-experience-category3-abb56a1e9f.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={1536} height={2048} sizes="(max-width: 760px) 100vw, 660px"  />
            <div className="absolute inset-0" data-node-id="I100:451;100:416" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} data-name="Shade" />
            <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex items-start left-[24px] overflow-clip px-[14px] py-[8px] rounded-[999px] top-[24px]" data-node-id="I100:451;100:417" data-name="Number pill">
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="I100:451;100:418">
                03
              </p>
            </div>
            <div className="absolute bottom-[24px] content-stretch flex gap-[16px] items-end left-[24px] overflow-clip right-[24px]" data-node-id="I100:451;100:419" data-name="Content">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px not-italic overflow-clip relative" data-node-id="I100:451;100:420" data-name="Frame">
                <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[32px] text-white w-full" data-node-id="I100:451;100:421">{`Kilimanjaro & Mount Meru`}</h3>
                <p className="font-[Poppins] font-normal leading-[1.55] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.88)] w-full" data-node-id="I100:451;100:422">{`Climb Africa's highest peaks.`}</p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="I100:451;100:423" data-name="Arrow">
                <div className="relative shrink-0 size-[20px]" data-node-id="I100:451;100:424" data-name="Frame">
                  <Image src={"/figma/frame1-670276b69e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                </div>
              </div>
            </div>
          </a>
          <a href={"/safaris?type=Cultural"} className={"h-[460px] overflow-clip relative rounded-[28px] shrink-0 w-[397px]"} data-name={"Card/Experience category"} >
            <Image src={"/figma/card-experience-category4-f9ccf5c33d.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={1650} height={2200} sizes="(max-width: 760px) 100vw, 660px"  />
            <div className="absolute inset-0" data-node-id="I100:463;100:416" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} data-name="Shade" />
            <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex items-start left-[24px] overflow-clip px-[14px] py-[8px] rounded-[999px] top-[24px]" data-node-id="I100:463;100:417" data-name="Number pill">
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="I100:463;100:418">
                04
              </p>
            </div>
            <div className="absolute bottom-[24px] content-stretch flex gap-[16px] items-end left-[24px] overflow-clip right-[24px]" data-node-id="I100:463;100:419" data-name="Content">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px not-italic overflow-clip relative" data-node-id="I100:463;100:420" data-name="Frame">
                <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[32px] text-white w-full" data-node-id="I100:463;100:421">
                  Cultural Tours
                </h3>
                <p className="font-[Poppins] font-normal leading-[1.55] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.88)] w-full" data-node-id="I100:463;100:422">
                  Time with Maasai and local communities.
                </p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="I100:463;100:423" data-name="Arrow">
                <div className="relative shrink-0 size-[20px]" data-node-id="I100:463;100:424" data-name="Frame">
                  <Image src={"/figma/frame1-670276b69e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                </div>
              </div>
            </div>
          </a>
          <a href={"/safaris?type=Honeymoon"} className={"h-[460px] overflow-clip relative rounded-[28px] shrink-0 w-[397px]"} data-name={"Card/Experience category"} >
            <Image src={"/figma/card-experience-category5-1dac31e5fd.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={2400} height={1807} sizes="(max-width: 760px) 100vw, 660px"  />
            <div className="absolute inset-0" data-node-id="I100:475;100:416" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} data-name="Shade" />
            <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex items-start left-[24px] overflow-clip px-[14px] py-[8px] rounded-[999px] top-[24px]" data-node-id="I100:475;100:417" data-name="Number pill">
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="I100:475;100:418">
                05
              </p>
            </div>
            <div className="absolute bottom-[24px] content-stretch flex gap-[16px] items-end left-[24px] overflow-clip right-[24px]" data-node-id="I100:475;100:419" data-name="Content">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px not-italic overflow-clip relative" data-node-id="I100:475;100:420" data-name="Frame">
                <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[32px] text-white w-full" data-node-id="I100:475;100:421">
                  Honeymoons
                </h3>
                <p className="font-[Poppins] font-normal leading-[1.55] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.88)] w-full" data-node-id="I100:475;100:422">
                  Romantic safaris and beach escapes.
                </p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="I100:475;100:423" data-name="Arrow">
                <div className="relative shrink-0 size-[20px]" data-node-id="I100:475;100:424" data-name="Frame">
                  <Image src={"/figma/frame1-670276b69e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                </div>
              </div>
            </div>
          </a>
          <a href={"/safaris?type=Wildlife"} className={"h-[460px] overflow-clip relative rounded-[28px] shrink-0 w-[397px]"} data-name={"Card/Experience category"} >
            <Image src={"/figma/card-experience-category6-4f48a222c0.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={1656} height={2200} sizes="(max-width: 760px) 100vw, 660px"  />
            <div className="absolute inset-0" data-node-id="I100:487;100:416" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} data-name="Shade" />
            <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex items-start left-[24px] overflow-clip px-[14px] py-[8px] rounded-[999px] top-[24px]" data-node-id="I100:487;100:417" data-name="Number pill">
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="I100:487;100:418">
                06
              </p>
            </div>
            <div className="absolute bottom-[24px] content-stretch flex gap-[16px] items-end left-[24px] overflow-clip right-[24px]" data-node-id="I100:487;100:419" data-name="Content">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px not-italic overflow-clip relative" data-node-id="I100:487;100:420" data-name="Frame">
                <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[32px] text-white w-full" data-node-id="I100:487;100:421">
                  Day Trips
                </h3>
                <p className="font-[Poppins] font-normal leading-[1.55] relative shrink-0 text-[15px] text-[rgba(255,255,255,0.88)] w-full" data-node-id="I100:487;100:422">
                  Big experiences in a single day from Arusha.
                </p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[52px]" data-node-id="I100:487;100:423" data-name="Arrow">
                <div className="relative shrink-0 size-[20px]" data-node-id="I100:487;100:424" data-name="Frame">
                  <Image src={"/figma/frame1-670276b69e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={20} height={20} unoptimized  />
                </div>
              </div>
            </div>
          </a>
        </div>
      </CarouselViewport>
      <div className="content-stretch flex gap-[24px] items-center overflow-clip relative shrink-0 w-full" data-node-id="99:417" data-name="Slider controls">
        <CarouselProgress />
        <CarouselDirection className="border-[1.2px] border-[rgba(42,29,19,0.3)] border-solid content-stretch flex flex-col items-center justify-center opacity-50 overflow-clip relative rounded-[999px] shrink-0 size-[56px]" direction={-1}>
          <div className="relative shrink-0 size-[22px]" data-node-id="99:422" data-name="Frame">
            <Image src={"/figma/frame2-90ae52d5a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={22} height={22} unoptimized  />
          </div>
        </CarouselDirection>
        <CarouselDirection className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[56px]" direction={1}>
          <div className="relative shrink-0 size-[22px]" data-node-id="99:425" data-name="Frame">
            <Image src={"/figma/frame3-fb6b6cf8d2.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={22} height={22} unoptimized  />
          </div>
        </CarouselDirection>
      </div>
    </Carousel>
  );
}
