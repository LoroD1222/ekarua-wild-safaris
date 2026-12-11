import Image from 'next/image';
import { guideExperienceYears } from '../app/site';

export default function SectionWhyTravelWithUs() {
  return (
    <section className={"content-stretch flex gap-[64px] items-center px-[100px] relative w-full"} data-node-id="95:336" data-name="Section/Why travel with us">
      <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[480px]" data-node-id="95:337" data-name="Frame">
        <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-full" data-node-id="97:268" data-name="Heading/Script title">
          <p className="font-['Kaushan_Script'] leading-[1.1] mb-[-10px] relative shrink-0 text-[#fe8e01] text-[3.25rem] whitespace-nowrap" data-node-id="I97:268;97:262">
            Expert guides
          </p>
          <h2 className="font-[Sigmar] leading-[0] min-w-full relative shrink-0 text-[#f9f3e8] text-[3.5rem] w-[min-content]" data-node-id="I97:268;97:263">
            <span className="block leading-[1.05] mb-0">Why travel </span>
            <span className="block leading-[1.05] text-[#fe8e01]">with us?</span>
          </h2>
        </div>
        <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] not-italic relative shrink-0 text-[1.0625rem] text-[rgba(239,227,207,0.8)] w-full" data-node-id="95:340">{`We're a Tanzania safari company based in Arusha. Every trip is planned by people who live here, with honest prices and a team that answers fast.`}</p>
        <div className="h-[309px] overflow-clip relative rounded-[28px] shrink-0 w-full" data-node-id="95:341" data-name="Photo – guide with guest">
          <Image src={"/figma/photo-guide-with-guest-0c2a682b78.webp"} alt="Safari guide with a guest" className={"absolute inset-0 max-w-none object-cover pointer-events-none rounded-[28px] size-full"} width={1656} height={2200} sizes="(max-width: 760px) 100vw, 660px"  />
          <div className="absolute backdrop-blur-[8px] bg-[rgba(42,29,19,0.55)] border border-[rgba(255,255,255,0.25)] border-solid content-stretch flex gap-[12px] items-center left-[18px] overflow-clip pl-[10px] pr-[18px] py-[10px] rounded-[999px] top-[221.5px] w-[222px]" data-node-id="95:342" data-name="Frame">
            <div className="bg-[#fe8e01] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[40px]" data-node-id="95:343" data-name="Frame">
              <div className="relative shrink-0 size-[22px]" data-node-id="102:377" data-name="Frame">
                <Image src={"/figma/frame-f57c9100cc.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={22} height={22} unoptimized  />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="95:347" data-name="Frame">
              <p className="font-[Sigmar] relative shrink-0 text-[1.125rem] text-white" data-node-id="95:348">
                {guideExperienceYears} years
              </p>
              <p className="font-[Poppins] font-medium relative shrink-0 text-[0.75rem] text-[rgba(255,255,255,0.85)]" data-node-id="95:349">
                of guiding experience
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative" data-node-id="95:350" data-name="Frame">
        <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="95:351" data-name="Frame">
          <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip pb-[34px] pt-[32px] px-[32px] relative rounded-[28px] self-stretch" data-node-id="95:352" data-name="Card/Why – Expert local guides">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="95:353" data-name="Frame">
              <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[76px]" data-node-id="102:350" data-name="Icon badge/guides">
                <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[62px]" data-node-id="102:351" data-name="Frame">
                  <div className="relative shrink-0 size-[34px]" data-node-id="102:352" data-name="icon/guides">
                    <Image src={"/figma/icon-guides-530417d797.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={34} height={34} unoptimized  />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-[Sigmar] leading-none not-italic relative shrink-0 text-[3.125rem] text-[rgba(239,227,207,0.2)] whitespace-nowrap" data-node-id="95:358" aria-hidden="true">
                01
              </p>
            </div>
            <h3 className="[word-break:break-word] font-[Sigmar] leading-[1.15] not-italic relative shrink-0 text-[#f9f3e8] text-[1.5rem] w-full" data-node-id="95:359">
              Expert local guides
            </h3>
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] not-italic relative shrink-0 text-[0.9375rem] text-[rgba(239,227,207,0.8)] w-full" data-node-id="95:360">
              Guides with {guideExperienceYears} years of safari experience who know every track and season.
            </p>
          </div>
          <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip pb-[34px] pt-[32px] px-[32px] relative rounded-[28px] self-stretch" data-node-id="95:361" data-name="Card/Why – Best Price Guarantee">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="95:362" data-name="Frame">
              <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[76px]" data-node-id="102:359" data-name="Icon badge/price">
                <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[62px]" data-node-id="102:360" data-name="Frame">
                  <div className="relative shrink-0 size-[34px]" data-node-id="102:361" data-name="icon/price">
                    <Image src={"/figma/icon-price-f242bc9992.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={34} height={34} unoptimized  />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-[Sigmar] leading-none not-italic relative shrink-0 text-[3.125rem] text-[rgba(239,227,207,0.2)] whitespace-nowrap" data-node-id="95:368" aria-hidden="true">
                02
              </p>
            </div>
            <h3 className="[word-break:break-word] font-[Sigmar] leading-[1.15] not-italic relative shrink-0 text-[#f9f3e8] text-[1.5rem] w-full" data-node-id="95:369">
              Best Price Guarantee
            </h3>
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] not-italic relative shrink-0 text-[0.9375rem] text-[rgba(239,227,207,0.8)] w-full" data-node-id="95:370">
              The best available rate when you book with us, with every cost confirmed upfront.
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="95:371" data-name="Frame">
          <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip pb-[34px] pt-[32px] px-[32px] relative rounded-[28px] self-stretch" data-node-id="95:372" data-name="Card/Why – Easy & quick booking">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="95:373" data-name="Frame">
              <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[76px]" data-node-id="102:365" data-name="Icon badge/booking">
                <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[62px]" data-node-id="102:366" data-name="Frame">
                  <div className="relative shrink-0 size-[34px]" data-node-id="102:367" data-name="icon/booking">
                    <Image src={"/figma/icon-booking-6c533b3536.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={34} height={34} unoptimized  />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-[Sigmar] leading-none not-italic relative shrink-0 text-[3.125rem] text-[rgba(239,227,207,0.2)] whitespace-nowrap" data-node-id="95:381" aria-hidden="true">
                03
              </p>
            </div>
            <h3 className="[word-break:break-word] font-[Sigmar] leading-[1.15] not-italic relative shrink-0 text-[#f9f3e8] text-[1.5rem] w-full" data-node-id="95:382">{`Easy & quick booking`}</h3>
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] not-italic relative shrink-0 text-[0.9375rem] text-[rgba(239,227,207,0.8)] w-full" data-node-id="95:383">
              A simple website and a friendly team that replies fast, by email or phone.
            </p>
          </div>
          <div className="backdrop-blur-[7px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip pb-[34px] pt-[32px] px-[32px] relative rounded-[28px] self-stretch" data-node-id="95:384" data-name="Card/Why – Tailor-made itineraries">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="95:385" data-name="Frame">
              <div className="border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[76px]" data-node-id="102:371" data-name="Icon badge/tailor">
                <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[62px]" data-node-id="102:372" data-name="Frame">
                  <div className="relative shrink-0 size-[34px]" data-node-id="102:373" data-name="icon/tailor">
                    <Image src={"/figma/icon-tailor-84fd1531a8.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={34} height={34} unoptimized  />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-[Sigmar] leading-none not-italic relative shrink-0 text-[3.125rem] text-[rgba(239,227,207,0.2)] whitespace-nowrap" data-node-id="95:391" aria-hidden="true">
                04
              </p>
            </div>
            <h3 className="[word-break:break-word] font-[Sigmar] leading-[1.15] not-italic relative shrink-0 text-[#f9f3e8] text-[1.5rem] w-full" data-node-id="95:392">
              Tailor-made itineraries
            </h3>
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.65] not-italic relative shrink-0 text-[0.9375rem] text-[rgba(239,227,207,0.8)] w-full" data-node-id="95:393">
              Every trip is built around your dates, budget and the wildlife you want to see.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
