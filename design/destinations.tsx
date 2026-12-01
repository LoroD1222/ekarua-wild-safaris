import { HeadingScriptTitle } from '../components/section-heading';
import Image from 'next/image';

export default function SectionDestinations() {
  return (
    <section className={"content-stretch flex flex-col gap-[56px] items-start pb-[120px] pt-[110px] px-[100px] relative w-full"} data-node-id="104:331" data-name="Section/Destinations" id={"destinations"}>
      <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="104:332" data-name="Header">
        <HeadingScriptTitle highlight="wild places"
          className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[541px]"
          script="Where we'll take you"
          title="Tanzania's
wild places"
        />
        <div className="content-stretch flex flex-col gap-[28px] items-end justify-center overflow-clip relative shrink-0 w-[620px]" data-node-id="104:336" data-name="Right">
          <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[17px] text-[rgba(42,29,19,0.75)] text-right w-[min-content]" data-node-id="104:337">
            Most guests fly into Kilimanjaro International Airport, close to our base in Arusha. We meet you there and handle every transfer and internal flight.
          </p>
          <a href={"/safaris"} className={"bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Button/Plan your trip"} >
            <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[18px] text-white whitespace-nowrap" data-node-id="104:339">
              Explore destinations
            </p>
            <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="104:340" data-name="Frame">
              <div className="relative shrink-0 size-[18px]" data-node-id="104:341" data-name="Frame">
                <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
              </div>
            </div>
          </a>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-node-id="113:337" data-name="Destination mosaic">
        <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="113:383" data-name="Row 3">
          <a href={"/climbing"} className={"content-stretch flex flex-[1_0_0] flex-col h-[420px] items-start justify-between min-w-px overflow-clip pb-[34px] pt-[28px] px-[36px] relative rounded-[28px]"} data-name={"Card/Destination – Kilimanjaro"} >
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
              <div className="absolute inset-0 overflow-hidden rounded-[28px]">
                <Image src={"/figma/card-destination-kilimanjaro-33a654e97b.webp"} alt={"Kilimanjaro"} className={"absolute h-[144.64%] left-0 max-w-none top-[-40.01%] w-full"} width={2400} height={1800} sizes="(max-width: 760px) 100vw, 660px"  />
              </div>
              <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
            </div>
            <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="113:385" data-name="Top">
              <div className="flex items-center justify-center relative shrink-0 size-[90.355px]" data-node-id="113:386">
                <div className="flex-none rotate-8">
                  <div className="bg-white border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] size-[80px]" data-name="Stamp/mountain">
                    <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="113:387" data-name="Frame">
                      <div className="relative shrink-0 size-[42px]" data-node-id="114:421" data-name="Frame">
                        <Image src={"/figma/frame1-b90aae8e18.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={42} height={42} unoptimized  />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="113:392" data-name="Title">
              <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-6px] relative shrink-0 text-[#fe8e01] text-[30px]" data-node-id="113:393">{`Africa's highest peak`}</p>
              <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[#f9f3e8] text-[56px]" data-node-id="113:394">
                Kilimanjaro
              </h3>
            </div>
          </a>
          <a href={"/zanzibar"} className={"content-stretch flex flex-col h-[420px] items-start justify-between overflow-clip pb-[34px] pt-[28px] px-[36px] relative rounded-[28px] shrink-0 w-[410px]"} data-name={"Card/Destination – Zanzibar"} >
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
              <Image src={"/figma/card-destination-zanzibar-79f83192b0.webp"} alt={"Zanzibar"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={2400} height={1507} sizes="(max-width: 760px) 100vw, 660px"  />
              <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
            </div>
            <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="113:396" data-name="Top">
              <div className="flex items-center justify-center relative shrink-0 size-[90.355px]" data-node-id="113:397">
                <div className="-rotate-8 flex-none">
                  <div className="bg-white border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] size-[80px]" data-name="Stamp/palm">
                    <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="113:398" data-name="Frame">
                      <div className="relative shrink-0 size-[42px]" data-node-id="114:425" data-name="Frame">
                        <Image src={"/figma/frame2-ec50e00f99.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={42} height={42} unoptimized  />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="113:403" data-name="Title">
              <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-6px] relative shrink-0 text-[#fe8e01] text-[30px]" data-node-id="113:404">
                Island escape
              </p>
              <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[#f9f3e8] text-[46px]" data-node-id="113:405">
                Zanzibar
              </h3>
            </div>
          </a>
        </div>
        <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="113:338" data-name="Row 1">
          <a href={"/safaris?destination=Tarangire"} className={"content-stretch flex flex-col h-[420px] items-start justify-between overflow-clip pb-[34px] pt-[28px] px-[36px] relative rounded-[28px] shrink-0 w-[410px]"} data-name={"Card/Destination – Tarangire"} >
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
              <Image src={"/figma/card-destination-tarangire-a4f320f7c5.webp"} alt={"Tarangire"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={1656} height={2200} sizes="(max-width: 760px) 100vw, 660px"  />
              <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
            </div>
            <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="113:350" data-name="Top">
              <div className="flex items-center justify-center relative shrink-0 size-[90.355px]" data-node-id="113:351">
                <div className="-rotate-8 flex-none">
                  <div className="bg-white border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] size-[80px]" data-name="Stamp/baobab">
                    <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="113:352" data-name="Frame">
                      <div className="relative shrink-0 size-[42px]" data-node-id="114:400" data-name="Frame">
                        <Image src={"/figma/frame3-bb72745558.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={42} height={42} unoptimized  />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="113:356" data-name="Title">
              <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-6px] relative shrink-0 text-[#fe8e01] text-[30px]" data-node-id="113:357">
                National park
              </p>
              <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[#f9f3e8] text-[46px]" data-node-id="113:358">
                Tarangire
              </h3>
            </div>
          </a>
          <a href={"/safaris?destination=Serengeti"} className={"content-stretch flex flex-[1_0_0] flex-col h-[420px] items-start justify-between min-w-px overflow-clip pb-[34px] pt-[28px] px-[36px] relative rounded-[28px]"} data-name={"Card/Destination – Serengeti"} >
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
              <Image src={"/figma/card-destination-serengeti-b77f6bb0e7.webp"} alt={"Serengeti"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 100vw, 660px"  />
              <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
            </div>
            <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="113:340" data-name="Top">
              <div className="flex items-center justify-center relative shrink-0 size-[90.355px]" data-node-id="113:341">
                <div className="flex-none rotate-8">
                  <div className="bg-white border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] size-[80px]" data-name="Stamp/acacia">
                    <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="113:342" data-name="Frame">
                      <div className="relative shrink-0 size-[42px]" data-node-id="114:397" data-name="Frame">
                        <Image src={"/figma/frame4-1b50056a1d.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={42} height={42} unoptimized  />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="113:346" data-name="Title">
              <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-6px] relative shrink-0 text-[#fe8e01] text-[30px]" data-node-id="113:347">
                National park
              </p>
              <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[#f9f3e8] text-[56px]" data-node-id="113:348">
                Serengeti
              </h3>
            </div>
          </a>
        </div>
        <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="113:359" data-name="Row 2">
          <a href={"/safaris?destination=Ngorongoro"} className={"content-stretch flex flex-[1_0_0] flex-col h-[420px] items-start justify-between min-w-px overflow-clip pb-[34px] pt-[28px] px-[36px] relative rounded-[28px]"} data-name={"Card/Destination – Ngorongoro"} >
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
              <Image src={"/figma/card-destination-ngorongoro-98ae6efefb.webp"} alt={"Ngorongoro"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={2400} height={1600} sizes="(max-width: 760px) 100vw, 660px"  />
              <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
            </div>
            <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="113:373" data-name="Top">
              <div className="flex items-center justify-center relative shrink-0 size-[90.355px]" data-node-id="113:374">
                <div className="flex-none rotate-8">
                  <div className="bg-white border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] size-[80px]" data-name="Stamp/crater">
                    <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="113:375" data-name="Frame">
                      <div className="relative shrink-0 size-[42px]" data-node-id="114:415" data-name="Frame">
                        <Image src={"/figma/frame5-169df4f249.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={42} height={42} unoptimized  />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="113:380" data-name="Title">
              <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-6px] relative shrink-0 text-[#fe8e01] text-[30px]" data-node-id="113:381">
                Conservation area
              </p>
              <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[#f9f3e8] text-[56px]" data-node-id="113:382">
                Ngorongoro
              </h3>
            </div>
          </a>
          <a href={"/?trip=Lake%20Manyara%20National%20Park#inquiry"} className={"content-stretch flex flex-col h-[420px] items-start justify-between overflow-clip pb-[34px] pt-[28px] px-[36px] relative rounded-[28px] shrink-0 w-[410px]"} data-name={"Card/Destination – Lake Manyara"} >
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
              <Image src={"/figma/card-destination-lake-manyara-ae3ff34a8f.webp"} alt={"Lake Manyara"} className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={1650} height={2200} sizes="(max-width: 760px) 100vw, 660px"  />
              <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
            </div>
            <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="113:361" data-name="Top">
              <div className="flex items-center justify-center relative shrink-0 size-[90.355px]" data-node-id="113:362">
                <div className="-rotate-8 flex-none">
                  <div className="bg-white border-[#fe8e01] border-[1.5px] border-dashed content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] size-[80px]" data-name="Stamp/lake">
                    <div className="bg-[#efe3cf] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[64px]" data-node-id="113:363" data-name="Frame">
                      <div className="relative shrink-0 size-[42px]" data-node-id="114:407" data-name="Frame">
                        <Image src={"/figma/frame6-0e69481088.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={42} height={42} unoptimized  />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="113:369" data-name="Title">
              <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-6px] relative shrink-0 text-[#fe8e01] text-[30px]" data-node-id="113:370">
                National park
              </p>
              <h3 className="font-[Sigmar] leading-[1.05] relative shrink-0 text-[#f9f3e8] text-[46px]" data-node-id="113:371">
                Lake Manyara
              </h3>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
