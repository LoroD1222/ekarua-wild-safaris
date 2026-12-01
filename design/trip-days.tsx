import { ItineraryMap } from '../components/itinerary-map';
import { TripTimeline } from '../components/trip-timeline';
import { HeadingScriptTitle } from '../components/section-heading';
import { ExpandDays, ItineraryStop } from '../components/controls';
import Image from 'next/image';

export default function SectionItinerary() {
  return (
    <section className={"content-stretch flex flex-col items-start pb-[100px] pt-[60px] px-[100px] relative w-full"} data-node-id="144:146" data-name="Section/Itinerary" id={"itinerary"}>
      <div className="content-stretch flex gap-[56px] items-start overflow-clip relative shrink-0 w-full" data-node-id="144:147" data-name="Columns">
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[400px]" data-node-id="144:148" data-name="Sidebar (sticky)">
          <div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip pb-[20px] pt-[14px] px-[14px] relative rounded-[28px] shrink-0 w-full" data-node-id="144:149" data-name="Route map card">
            <ItineraryMap />
            <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip px-[8px] relative shrink-0 w-full" data-node-id="144:190" data-name="Your route">
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-[rgba(42,29,19,0.5)] tracking-[1.32px] whitespace-nowrap" data-node-id="144:191">
                YOUR ROUTE
              </p>
              <ItineraryStop className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" label="Arusha" day={1}>
                <div className="bg-[#2a1d13] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[24px]" data-node-id="144:193" data-name="Frame">
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="144:194">
                    1
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-[Poppins] font-medium leading-[normal] min-w-px not-italic relative text-[#2a1d13] text-[14px]" data-node-id="144:195">
                  Arusha
                </p>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="144:196" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[11px] whitespace-nowrap" data-node-id="144:197">{`Day 1 & 7`}</p>
                </div>
              </ItineraryStop>
              <ItineraryStop className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" label="Central Serengeti" day={2}>
                <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[24px]" data-node-id="144:199" data-name="Frame">
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="144:200">
                    2
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-[Poppins] font-medium leading-[normal] min-w-px not-italic relative text-[#2a1d13] text-[14px]" data-node-id="144:201">
                  Central Serengeti
                </p>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="144:202" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[11px] whitespace-nowrap" data-node-id="144:203">
                    Day 2
                  </p>
                </div>
              </ItineraryStop>
              <ItineraryStop className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" label="Northern Serengeti (Kogatende)" day={4}>
                <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[24px]" data-node-id="144:205" data-name="Frame">
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="144:206">
                    3
                  </p>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-[Poppins] font-medium leading-[normal] min-w-px not-italic relative text-[#2a1d13] text-[14px]" data-node-id="144:207">
                  Northern Serengeti (Kogatende)
                </p>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="144:208" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[11px] whitespace-nowrap" data-node-id="144:209">
                    Days 3–5
                  </p>
                </div>
              </ItineraryStop>
              <ItineraryStop className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" label="Ngorongoro Crater" day={7}>
                <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[24px]" data-node-id="144:211" data-name="Frame">
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="144:212">
                    4
                  </p>
                </div>
                <span className={"[word-break:break-word] flex-[1_0_0] font-[Poppins] font-medium leading-[normal] min-w-px not-italic relative text-[#2a1d13] text-[14px]"} data-name={""} >
                  Ngorongoro Crater
                </span>
                <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="144:214" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#c96d00] text-[11px] whitespace-nowrap" data-node-id="144:215">
                    Days 6–7
                  </p>
                </div>
              </ItineraryStop>
            </div>
          </div>
          <div className="bg-[#2a1d13] content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[28px] relative rounded-[28px] shrink-0 w-full" data-node-id="144:216" data-name="Plan card">
            <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 text-[26px] w-full" data-node-id="144:217" data-name="Frame">
              <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-4px] relative shrink-0 text-[#fe8e01] whitespace-nowrap" data-node-id="144:218">
                Plan this trip
              </p>
              <p className="font-[Sigmar] leading-[1.1] min-w-full relative shrink-0 text-[#f9f3e8] w-[min-content]" data-node-id="144:219">
                Make this safari yours
              </p>
            </div>
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[14px] text-[rgba(249,243,232,0.75)] w-[min-content]" data-node-id="144:220">
              Change the days, the lodges or the pace. A planner in Arusha will send you a first proposal.
            </p>
            <a href={"/#contact"} className={"bg-[#fe8e01] content-stretch flex items-center justify-between overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0 w-full"} data-name={"Button/Plan your trip"} >
              <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[18px] text-white whitespace-nowrap" data-node-id="144:222">
                Request a quote
              </p>
              <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="144:223" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="144:224" data-name="Frame">
                  <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                </div>
              </div>
            </a>
            <a href="https://wa.me/255741431612" className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 min-h-[44px]" data-node-id="144:226" data-name="WhatsApp link">
              <div className="relative shrink-0 size-[18px]" data-node-id="144:227" data-name="Frame">
                <Image src={"/figma/frame2-e2013a9b23.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
              </div>
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f9f3e8] text-[14px] whitespace-nowrap" data-node-id="144:229">
                Or chat with us on WhatsApp
              </p>
            </a>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px overflow-clip relative" data-node-id="144:230" data-name="Day by day">
          <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="144:231" data-name="Frame">
            <HeadingScriptTitle highlight="itinerary" className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[500px]" script="Day by day" title="Your itinerary" />
            <ExpandDays className={"text-[14px] font-semibold bg-white border border-[rgba(42,29,19,0.12)] border-solid content-stretch flex gap-[8px] items-center overflow-clip px-[18px] py-[12px] relative rounded-[999px] shrink-0"} >
              <div className="relative shrink-0 size-[16px]" data-node-id="144:237" data-name="Frame">
                <Image src={"/figma/frame3-3fb6ea78cd.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
              </div>
            </ExpandDays>
          </div>
          <TripTimeline />
        </div>
      </div>
    </section>
  );
}
