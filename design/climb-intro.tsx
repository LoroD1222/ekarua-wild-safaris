import Image from 'next/image';
import { HeadingScriptTitle } from '../components/section-heading';
const imgFrame2 = "/figma/climbing-frame2-08b744f189.webp";
const imgLine = "/figma/climbing-line-11c174cfb5.svg";
const imgFrame = "/figma/climbing-frame-eab41a8a3f.svg";
const imgFrame1 = "/figma/climbing-frame1-17f677777f.svg";
const imgLine1 = "/figma/climbing-line1-1f287e5393.svg";
const imgFrame3 = "/figma/climbing-frame3-aef4b569f1.svg";
const imgFrame4 = "/figma/climbing-frame4-49985dd113.svg";
export default function SectionIntro() {
  return (
    <section className="content-stretch flex gap-[72px] items-start pb-[18px] pt-[20px] px-[100px] relative w-full" data-node-id="154:260" data-name="Section/Intro">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px overflow-clip relative" data-node-id="154:261" data-name="Frame">
        <HeadingScriptTitle highlight="one adventure"
          className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[620px]"
          script="Africa's highest peaks"
          title="Two mountains,
one adventure"
        />
        <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.7] min-w-full not-italic relative shrink-0 text-[1.0625rem] text-[rgba(42,29,19,0.8)] w-[min-content]" data-node-id="154:265">{`You don't need to be an expert climber to stand on the roof of Africa. With a skilled guide and the right route, either summit is within reach. Here's how the two compare.`}</p>
        <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-node-id="169:221" data-name="Mountain compare">
          <div className="bg-[#2a1d13] content-stretch flex flex-[1_0_0] flex-col gap-[14px] items-start min-w-px overflow-clip p-[22px] relative rounded-[26px]" data-node-id="169:222" data-name="Mountain/Kilimanjaro">
            <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="169:223" data-name="Frame">
              <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-2px] relative shrink-0 text-[#fe8e01] text-[1.25rem]" data-node-id="169:224">{`Africa's highest peak`}</p>
              <p className="font-[Sigmar] leading-[1.1] relative shrink-0 text-[#f9f3e8] text-[1.5rem]" data-node-id="169:225">
                Kilimanjaro
              </p>
            </div>
            <div className="content-stretch flex items-baseline overflow-clip relative shrink-0" data-node-id="169:226" data-name="Frame">
              <p className="[word-break:break-word] font-[Sigmar] leading-none not-italic relative shrink-0 text-[#fe8e01] text-[2.375rem] whitespace-nowrap" data-node-id="169:227">
                5,895 m
              </p>
            </div>
            <div className="h-0 relative shrink-0 w-full" data-node-id="169:228" data-name="Line">
              <div className="absolute inset-[-1px_0_0_0]">
                <Image alt="" className="block max-w-none size-full" src={imgLine} width={241} height={1} unoptimized />
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="169:229" data-name="Frame">
              <div className="relative shrink-0 size-[16px]" data-node-id="169:230" data-name="Frame">
                <Image alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} width={16} height={16} unoptimized />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-[Poppins] font-normal leading-[normal] min-w-px not-italic relative text-[0.8125rem] text-[rgba(249,243,232,0.6)]" data-node-id="169:233">
                Duration
              </p>
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f9f3e8] text-[0.8125rem] whitespace-nowrap" data-node-id="169:234">
                6–9 days
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="169:235" data-name="Frame">
              <div className="relative shrink-0 size-[16px]" data-node-id="169:236" data-name="Frame">
                <Image alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} width={16} height={16} unoptimized />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-[Poppins] font-normal leading-[normal] min-w-px not-italic relative text-[0.8125rem] text-[rgba(249,243,232,0.6)]" data-node-id="169:238">
                Difficulty
              </p>
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f9f3e8] text-[0.8125rem] whitespace-nowrap" data-node-id="169:239">
                Challenging
              </p>
            </div>
          </div>
          <div className="bg-white border border-[rgba(42,29,19,0.08)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[14px] items-start min-w-px overflow-clip p-[22px] relative rounded-[26px]" data-node-id="169:245" data-name="Mountain/Mount Meru">
            <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="169:246" data-name="Frame">
              <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-2px] relative shrink-0 text-[#fe8e01] text-[1.25rem]" data-node-id="169:247">{`Tanzania's second-highest`}</p>
              <p className="font-[Sigmar] leading-[1.1] relative shrink-0 text-[#2a1d13] text-[1.5rem]" data-node-id="169:248">
                Mount Meru
              </p>
            </div>
            <div className="content-stretch flex items-baseline overflow-clip relative shrink-0" data-node-id="169:249" data-name="Frame">
              <p className="[word-break:break-word] font-[Sigmar] leading-none not-italic relative shrink-0 text-[#2a1d13] text-[2.375rem] whitespace-nowrap" data-node-id="169:250">
                4,566 m
              </p>
            </div>
            <div className="h-0 relative shrink-0 w-full" data-node-id="169:251" data-name="Line">
              <div className="absolute inset-[-1px_0_0_0]">
                <Image alt="" className="block max-w-none size-full" src={imgLine1} width={241} height={1} unoptimized />
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="169:252" data-name="Frame">
              <div className="relative shrink-0 size-[16px]" data-node-id="169:253" data-name="Frame">
                <Image alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} width={16} height={16} unoptimized />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-[Poppins] font-normal leading-[normal] min-w-px not-italic relative text-[0.8125rem] text-[rgba(42,29,19,0.6)]" data-node-id="169:256">
                Duration
              </p>
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.8125rem] whitespace-nowrap" data-node-id="169:257">
                3–4 days
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="169:258" data-name="Frame">
              <div className="relative shrink-0 size-[16px]" data-node-id="169:259" data-name="Frame">
                <Image alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} width={16} height={16} unoptimized />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-[Poppins] font-normal leading-[normal] min-w-px not-italic relative text-[0.8125rem] text-[rgba(42,29,19,0.6)]" data-node-id="169:261">
                Difficulty
              </p>
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2a1d13] text-[0.8125rem] whitespace-nowrap" data-node-id="169:262">
                Steep but short
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#2a1d13] h-[560px] overflow-clip relative rounded-[32px] shrink-0 w-[580px]" data-node-id="154:267" data-name="Altitude graphic">
        <div className="absolute h-[560px] left-0 top-[-2px] w-[580px]" data-node-id="154:268" data-name="Frame">
          <Image alt="View from Mount Meru crater rim toward Kilimanjaro" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame2} width={2400} height={1350} sizes="(max-width: 760px) 100vw, 1100px" />
        </div>
        <div className="absolute backdrop-blur-[8px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex gap-[10px] items-center left-[346px] overflow-clip pl-[8px] pr-[16px] py-[8px] rounded-[999px] top-[84px]" data-node-id="169:268" data-name="Peak label/Kilimanjaro">
          <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[30px]" data-node-id="169:269" data-name="Frame">
            <div className="relative shrink-0 size-[16px]" data-node-id="169:270" data-name="Frame">
              <Image alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} width={16} height={16} unoptimized />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="169:272" data-name="Frame">
            <p className="font-[Sigmar] relative shrink-0 text-[0.9375rem] text-white" data-node-id="169:273">
              Kilimanjaro
            </p>
            <p className="font-[Poppins] font-medium relative shrink-0 text-[0.6875rem] text-[rgba(255,255,255,0.85)]" data-node-id="169:274">
              5,895 m · in the distance
            </p>
          </div>
        </div>
        <div className="absolute backdrop-blur-[8px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex gap-[10px] items-center left-[34px] overflow-clip pl-[8px] pr-[16px] py-[8px] rounded-[999px] top-[465px]" data-node-id="169:275" data-name="Peak label/Mount Meru">
          <div className="bg-white content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[30px]" data-node-id="169:276" data-name="Frame">
            <div className="relative shrink-0 size-[16px]" data-node-id="169:277" data-name="Frame">
              <Image alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} width={16} height={16} unoptimized />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="169:279" data-name="Frame">
            <p className="font-[Sigmar] relative shrink-0 text-[0.9375rem] text-white" data-node-id="169:280">
              Mount Meru
            </p>
            <p className="font-[Poppins] font-medium relative shrink-0 text-[0.6875rem] text-[rgba(255,255,255,0.85)]" data-node-id="169:281">
              4,566 m · you are here
            </p>
          </div>
        </div>
        <div className="absolute bg-[rgba(42,29,19,0.7)] content-stretch flex items-start left-[24px] overflow-clip px-[14px] py-[7px] rounded-[999px] top-[24px]" data-node-id="169:282" data-name="Frame">
          <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.75rem] text-white whitespace-nowrap" data-node-id="169:283">
            View from the Meru crater rim
          </p>
        </div>
      </div>
    </section>
  );
}