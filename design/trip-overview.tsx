import { HeadingScriptTitle } from '../components/section-heading';
import { Photo } from '../components/photo';
import Image from 'next/image';

const gallery = [
  { src: '/figma/photo1-d0246ce1d3.webp', label: 'Safari vehicles at the Serengeti entrance' },
  { src: '/figma/photo1-4e4308144c.webp', label: 'Travelers beside a safari vehicle' },
  { src: '/figma/photo5-5146186ca0.webp', label: 'Safari vehicle on the Serengeti plains' },
];

export default function SectionOverview() {
  return (
    <section className={"content-stretch flex gap-[64px] items-start pb-[60px] pt-[100px] px-[100px] relative w-full"} data-node-id="143:265" data-name="Section/Overview" id={"overview"}>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px overflow-clip relative" data-node-id="143:266" data-name="Left">
        <HeadingScriptTitle highlight="on earth"
          className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-full"
          script="Trip overview"
          title="The greatest show
on earth"
        />
        <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.7] not-italic relative shrink-0 text-[17px] text-[rgba(42,29,19,0.8)] w-full" data-node-id="143:270">{`This safari follows the wildebeest north to the Mara River, where the herds plunge through crocodile-filled water. You'll spend two full days in the northern Serengeti for the best chance of seeing a crossing, with lions, leopards and cheetahs never far behind.`}</p>
        <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.7] not-italic relative shrink-0 text-[17px] text-[rgba(42,29,19,0.8)] w-full" data-node-id="143:271">
          The trip starts and ends in Arusha, passes through the central Serengeti on the way north, and finishes with a night on the Ngorongoro Crater rim and a game drive on the crater floor.
        </p>
        <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="143:272" data-name="Quick facts">
          <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="143:273" data-name="Frame">
            <div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip pl-[12px] pr-[14px] py-[12px] relative rounded-[20px]" data-node-id="143:274" data-name="Fact/Duration">
              <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="143:275" data-name="Stamp/Duration">
                <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[36px]" data-node-id="143:276" data-name="Frame">
                  <div className="relative shrink-0 size-[24px]" data-node-id="143:277" data-name="Frame">
                    <Image src={"/figma/frame-a3c71739eb.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={24} height={24} unoptimized  />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-[Poppins] font-semibold items-start leading-[normal] min-w-px not-italic overflow-clip relative" data-node-id="143:280" data-name="Frame">
                <p className="relative shrink-0 text-[10px] text-[rgba(42,29,19,0.5)] tracking-[1.2px] whitespace-nowrap" data-node-id="143:281">
                  DURATION
                </p>
                <p className="min-w-full relative shrink-0 text-[#2a1d13] text-[14px] w-[min-content]" data-node-id="143:282">
                  7 days / 6 nights
                </p>
              </div>
            </div>
            <div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip pl-[12px] pr-[14px] py-[12px] relative rounded-[20px]" data-node-id="143:283" data-name="Fact/Trip type">
              <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="143:284" data-name="Stamp/Trip type">
                <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[36px]" data-node-id="143:285" data-name="Frame">
                  <div className="relative shrink-0 size-[24px]" data-node-id="143:286" data-name="Frame">
                    <Image src={"/figma/frame1-e4b618c306.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={24} height={24} unoptimized  />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-[Poppins] font-semibold items-start leading-[normal] min-w-px not-italic overflow-clip relative" data-node-id="143:290" data-name="Frame">
                <p className="relative shrink-0 text-[10px] text-[rgba(42,29,19,0.5)] tracking-[1.2px] whitespace-nowrap" data-node-id="143:291">
                  TRIP TYPE
                </p>
                <p className="min-w-full relative shrink-0 text-[#2a1d13] text-[14px] w-[min-content]" data-node-id="143:292">
                  Private safari
                </p>
              </div>
            </div>
            <div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip pl-[12px] pr-[14px] py-[12px] relative rounded-[20px]" data-node-id="143:293" data-name="Fact/Start / end">
              <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="143:294" data-name="Stamp/Start / end">
                <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[36px]" data-node-id="143:295" data-name="Frame">
                  <div className="relative shrink-0 size-[24px]" data-node-id="143:296" data-name="Frame">
                    <Image src={"/figma/frame2-559a4f8d0f.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={24} height={24} unoptimized  />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-[Poppins] font-semibold items-start leading-[normal] min-w-px not-italic overflow-clip relative" data-node-id="143:299" data-name="Frame">
                <p className="relative shrink-0 text-[10px] text-[rgba(42,29,19,0.5)] tracking-[1.2px] whitespace-nowrap" data-node-id="143:300">
                  START / END
                </p>
                <p className="min-w-full relative shrink-0 text-[#2a1d13] text-[14px] w-[min-content]" data-node-id="143:301">
                  Arusha
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="143:302" data-name="Frame">
            <div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip pl-[12px] pr-[14px] py-[12px] relative rounded-[20px]" data-node-id="143:303" data-name="Fact/Best time">
              <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="143:304" data-name="Stamp/Best time">
                <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[36px]" data-node-id="143:305" data-name="Frame">
                  <div className="relative shrink-0 size-[24px]" data-node-id="143:306" data-name="Frame">
                    <Image src={"/figma/frame3-a17c716e0e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={24} height={24} unoptimized  />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-[Poppins] font-semibold items-start leading-[normal] min-w-px not-italic overflow-clip relative" data-node-id="143:309" data-name="Frame">
                <p className="relative shrink-0 text-[10px] text-[rgba(42,29,19,0.5)] tracking-[1.2px] whitespace-nowrap" data-node-id="143:310">
                  BEST TIME
                </p>
                <p className="min-w-full relative shrink-0 text-[#2a1d13] text-[14px] w-[min-content]" data-node-id="143:311">
                  July to October
                </p>
              </div>
            </div>
            <div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip pl-[12px] pr-[14px] py-[12px] relative rounded-[20px]" data-node-id="143:312" data-name="Fact/Stay">
              <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="143:313" data-name="Stamp/Stay">
                <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[36px]" data-node-id="143:314" data-name="Frame">
                  <div className="relative shrink-0 size-[24px]" data-node-id="143:315" data-name="Frame">
                    <Image src={"/figma/frame4-bc227dc108.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={24} height={24} unoptimized  />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-[Poppins] font-semibold items-start leading-[normal] min-w-px not-italic overflow-clip relative" data-node-id="143:318" data-name="Frame">
                <p className="relative shrink-0 text-[10px] text-[rgba(42,29,19,0.5)] tracking-[1.2px] whitespace-nowrap" data-node-id="143:319">
                  STAY
                </p>
                <p className="min-w-full relative shrink-0 text-[#2a1d13] text-[14px] w-[min-content]" data-node-id="143:320">{`Hotel, camps & lodge`}</p>
              </div>
            </div>
            <div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px overflow-clip pl-[12px] pr-[14px] py-[12px] relative rounded-[20px]" data-node-id="143:321" data-name="Fact/Travel dates">
              <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="143:322" data-name="Stamp/Travel dates">
                <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[36px]" data-node-id="143:323" data-name="Frame">
                  <div className="relative shrink-0 size-[24px]" data-node-id="143:324" data-name="Frame">
                    <Image src={"/figma/frame5-ca37b8ccea.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={24} height={24} unoptimized  />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-[Poppins] font-semibold items-start leading-[normal] min-w-px not-italic overflow-clip relative" data-node-id="143:326" data-name="Frame">
                <p className="relative shrink-0 text-[10px] text-[rgba(42,29,19,0.5)] tracking-[1.2px] whitespace-nowrap" data-node-id="143:327">
                  TRAVEL DATES
                </p>
                <p className="min-w-full relative shrink-0 text-[#2a1d13] text-[14px] w-[min-content]" data-node-id="143:328">
                  Your choice
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-[520px]" data-node-id="143:329" data-name="Gallery">
        <Photo gallery={gallery} className={"content-stretch flex flex-col h-[360px] items-start justify-end pb-[16px] pl-[16px] relative rounded-[28px] shrink-0 w-full"} src={"/figma/photo1-d0246ce1d3.webp"} label={"Serengeti itinerary photo"}>
          <Image src={"/figma/photo1-d0246ce1d3.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={2400} height={1807} sizes="(max-width: 760px) 100vw, 660px"  />
        </Photo>
        <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="143:331" data-name="Frame">
          <Photo gallery={gallery} className={"content-stretch flex flex-[1_0_0] flex-col h-[220px] items-end justify-end min-w-px pb-[14px] pr-[14px] relative rounded-[24px]"} src={"/figma/photo1-4e4308144c.webp"} label={"Serengeti itinerary photo"}>
            <Image src={"/figma/photo1-4e4308144c.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full"} width={1656} height={2200} sizes="(max-width: 760px) 100vw, 660px"  />
          </Photo>
          <Photo gallery={gallery} className={"content-stretch flex flex-[1_0_0] flex-col h-[220px] items-end justify-end min-w-px overflow-clip pb-[14px] pr-[14px] relative rounded-[24px]"} src={"/figma/photo5-5146186ca0.webp"} label={"Serengeti itinerary photo"}>
            <Image src={"/figma/photo5-5146186ca0.webp"} alt={""} className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 100vw, 660px"  />
            <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.25)] border border-[rgba(255,255,255,0.5)] border-solid content-stretch flex gap-[8px] items-center overflow-clip px-[14px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="143:334" data-name="View photos">
              <div className="relative shrink-0 size-[16px]" data-node-id="143:335" data-name="Frame">
                <Image src={"/figma/frame6-93beab070f.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
              </div>
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="143:339">
                View all photos
              </p>
            </div>
          </Photo>
        </div>
      </div>
    </section>
  );
}
