import { plannerPath, whatsappUrl } from '../app/site';
import Image from 'next/image';

const spacing = {
  home: 'py-[120px]',
  about: 'py-[120px]',
  safaris: 'pb-[120px] pt-[40px]',
  climbing: 'pb-[120px] pt-[20px]',
  zanzibar: 'pb-[120px] pt-[270px]',
} as const;

export default function SectionPlanYourTripCta({ variant = 'home' }: { variant?: keyof typeof spacing }) {
  return (
    <section className={`flex w-full flex-col items-start px-[100px] relative ${spacing[variant]}`} data-node-id="117:339" data-name="Section/Plan your trip CTA" id="contact">
      <div className="bg-white border border-[rgba(42,29,19,0.08)] border-solid content-stretch flex items-start overflow-clip p-[18px] relative rounded-[40px] shadow-[0px_30px_60px_-10px_rgba(42,29,19,0.1)] shrink-0 w-full" data-node-id="117:340" data-name="CTA card">
        <div className="content-stretch flex flex-col items-start justify-between overflow-clip p-[24px] relative rounded-[28px] self-stretch shrink-0 w-[500px]" data-node-id="117:341" data-name="Photo side">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
            <Image
              src="/figma/photo-side-57236f3975.webp"
              alt=""
              className="absolute max-w-none object-cover rounded-[28px] size-full"
              width={1650}
              height={2200}
              sizes="(max-width: 460px) 400px, (max-width: 920px) 90vw, 660px"
            />
            <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
          </div>
          <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex gap-[10px] items-center overflow-clip pl-[14px] pr-[18px] py-[10px] relative rounded-[999px] shrink-0" data-node-id="117:342" data-name="Badge/Online">
            <div className="relative shrink-0 size-[10px]" data-node-id="117:343" data-name="Ellipse">
              <div className="absolute inset-[-100%]">
                <Image src={"/figma/ellipse-2e6e392931.svg"} alt={""} className={"block max-w-none size-full"} width={30} height={30} unoptimized  />
              </div>
            </div>
            <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-white whitespace-nowrap" data-node-id="117:344">
              Our team is online on WhatsApp
            </p>
          </div>
          <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.35)] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[22px] relative rounded-[24px] shrink-0 w-full" data-node-id="117:345" data-name="Bottom card">
            <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="130:338" data-name="Location">
              <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[34px]" data-node-id="130:339" data-name="Pin">
                <div className="relative shrink-0 size-[18px]" data-node-id="130:340" data-name="Frame">
                  <Image src={"/figma/frame-376bb3569b.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                </div>
              </div>
              <p className="[word-break:break-word] font-[Sigmar] leading-[1.1] not-italic relative shrink-0 text-[1.375rem] text-white whitespace-nowrap" data-node-id="117:346">
                Based in Arusha
              </p>
            </div>
            <p className="[word-break:break-word] font-[Poppins] font-medium leading-[1.5] min-w-full not-italic relative shrink-0 text-[0.9375rem] text-white w-[min-content]" data-node-id="117:347">
              Real people who live here plan every trip, not a call centre.
            </p>
            <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0" data-node-id="117:348" data-name="Frame">
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="117:349" data-name="Frame">
                <div className="relative shrink-0 size-[16px]" data-node-id="117:350" data-name="Frame">
                  <Image src={"/figma/frame1-a762d2d9f2.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                </div>
                <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(255,255,255,0.9)] whitespace-nowrap" data-node-id="117:352">
                  Tailor-made
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="117:353" data-name="Frame">
                <div className="relative shrink-0 size-[16px]" data-node-id="117:354" data-name="Frame">
                  <Image src={"/figma/frame1-a762d2d9f2.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                </div>
                <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(255,255,255,0.9)] whitespace-nowrap" data-node-id="117:356">
                  Local guides
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="117:357" data-name="Frame">
                <div className="relative shrink-0 size-[16px]" data-node-id="117:358" data-name="Frame">
                  <Image src={"/figma/frame1-a762d2d9f2.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                </div>
                <p className="[word-break:break-word] font-[Poppins] font-medium leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-[rgba(255,255,255,0.9)] whitespace-nowrap" data-node-id="117:360">
                  Fast replies
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px overflow-clip pb-[38px] pl-[56px] pr-[38px] pt-[44px] relative self-stretch" data-node-id="117:361" data-name="Content">
          <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-full" data-node-id="117:362" data-name="Heading/Script title">
            <p className="font-['Kaushan_Script'] leading-[1.1] mb-[-10px] relative shrink-0 text-[#fe8e01] text-[2.3125rem] whitespace-nowrap" data-node-id="I117:362;97:265">{`Let's get you to Tanzania`}</p>
            <h2 className="font-[Sigmar] leading-[0] min-w-full relative shrink-0 text-[#2a1d13] text-[3.5rem] w-[min-content]" data-node-id="I117:362;97:266">
              <span className="block leading-[1.05] mb-0">Plan your trip </span>
              <span className="block leading-[1.05] text-[#fe8e01]">with us</span>
            </h2>
          </div>
          <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] not-italic relative shrink-0 text-[1.0625rem] text-[rgba(42,29,19,0.75)] w-full" data-node-id="117:365">{`Let us craft your dream adventure! Pick the way you like to talk, and we'll start shaping your safari.`}</p>
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="117:366" data-name="Contact options">
            <a data-name="Option/Web form" href={plannerPath} className={"bg-[rgba(254,142,1,0.08)] border border-[rgba(254,142,1,0.7)] border-solid content-stretch flex gap-[18px] items-center overflow-clip pl-[14px] pr-[16px] py-[14px] relative rounded-[24px] shrink-0 w-full"} >
              <div className="bg-white border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="117:398" data-name="Stamp/Web form">
                <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[50px]" data-node-id="117:399" data-name="Frame">
                  <div className="relative shrink-0 size-[30px]" data-node-id="117:400" data-name="Frame">
                    <Image src={"/figma/frame2-bc715b5fe6.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={30} height={30} unoptimized  />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px not-italic overflow-clip relative" data-node-id="117:404" data-name="Frame">
                <p className="font-[Sigmar] relative shrink-0 text-[#2a1d13] text-[1.375rem] w-full" data-node-id="117:405">
                  Web form
                </p>
                <p className="font-[Poppins] font-normal relative shrink-0 text-[0.875rem] text-[rgba(42,29,19,0.65)] w-full" data-node-id="117:406">
                  Get a tailor-made plan for your dates
                </p>
              </div>
              <div className="bg-[rgba(254,142,1,0.18)] content-stretch flex items-start overflow-clip px-[10px] py-[5px] relative rounded-[999px] shrink-0" data-node-id="117:376" data-name="Tag">
                <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#fe8e01] text-[0.6875rem] tracking-[1.1px] whitespace-nowrap" data-node-id="117:377">
                  RECOMMENDED
                </p>
              </div>
              <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="117:407" data-name="Arrow">
                <div className="relative shrink-0 size-[18px]" data-node-id="117:408" data-name="Frame">
                  <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                </div>
              </div>
            </a>
            <a href={whatsappUrl} className={"bg-[#f9f3e8] border border-[rgba(42,29,19,0.08)] border-solid content-stretch flex gap-[18px] items-center overflow-clip pl-[14px] pr-[16px] py-[14px] relative rounded-[24px] shrink-0 w-full"} data-name={"Option/WhatsApp"} >
              <div className="bg-white border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="117:368" data-name="Stamp/WhatsApp">
                <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[50px]" data-node-id="117:369" data-name="Frame">
                  <div className="relative shrink-0 size-[30px]" data-node-id="117:370" data-name="Frame">
                    <Image src={"/figma/frame4-5396290d3b.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={30} height={30} unoptimized  />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px not-italic overflow-clip relative" data-node-id="117:373" data-name="Frame">
                <p className="font-[Sigmar] relative shrink-0 text-[#2a1d13] text-[1.375rem] w-full" data-node-id="117:374">
                  WhatsApp
                </p>
                <p className="font-[Poppins] font-normal relative shrink-0 text-[0.875rem] text-[rgba(42,29,19,0.65)] w-full" data-node-id="117:375">
                  Prefer to message? Chat with us
                </p>
              </div>
              <div className="border-[1.5px] border-[rgba(42,29,19,0.25)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-node-id="117:378" data-name="Arrow">
                <div className="relative shrink-0 size-[18px]" data-node-id="117:379" data-name="Frame">
                  <Image src={"/figma/frame5-cbe7f04b10.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                </div>
              </div>
            </a>
          </div>
          <div className="bg-[rgba(254,142,1,0.07)] border border-[rgba(254,142,1,0.5)] border-dashed content-stretch flex gap-[20px] items-start overflow-clip px-[22px] py-[20px] relative rounded-[24px] shrink-0 w-full" data-name="Video call">
            <div className="bg-white border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="117:412" data-name="Stamp/Video call">
              <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[50px]" data-node-id="117:413" data-name="Frame">
                <div className="relative shrink-0 size-[30px]" data-node-id="117:414" data-name="Frame">
                  <Image src={"/figma/frame6-3f857c0995.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={30} height={30} unoptimized  />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="117:417" data-name="Frame">
              <p className="[word-break:break-word] font-[Sigmar] leading-[normal] min-w-full not-italic relative shrink-0 text-[#2a1d13] text-[1.25rem] w-[min-content]" data-node-id="117:418">
                Prefer to talk face to face?
              </p>
              <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[0.875rem] text-[rgba(42,29,19,0.7)] w-[min-content]" data-node-id="117:419">
                Schedule a video call with our experts to go over your questions, preferences and any concerns.
              </p>
              <div className="relative shrink-0 size-[10px]" data-node-id="117:425" data-name="Frame" />
              <a href={"/?trip=Video%20meeting#inquiry"} className={"bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Button/Plan your trip"} >
                <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="117:421">
                  Book a meeting
                </p>
                <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="117:422" data-name="Frame">
                  <div className="relative shrink-0 size-[18px]" data-node-id="117:423" data-name="Frame">
                    <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
