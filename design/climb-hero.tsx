import Link from 'next/link';
import { Navigation } from '../components/navigation';
import Image from 'next/image';

export default function Hero() {
  return (
    <div className="content-stretch flex flex-col gap-[110px] items-start pb-[180px] relative size-full" data-node-id="154:215" data-name="Hero">
      <Image src={"/figma/card-destination-kilimanjaro-33a654e97b.webp"} alt={"Mount Kilimanjaro viewed across open grassland"} className={"absolute inset-0 max-w-none object-cover pointer-events-none size-full"} width={2400} height={1800} sizes="(max-width: 1920px) 100vw, 1920px" fetchPriority="high" preload />
      <div className="absolute inset-0" data-node-id="164:222" style={{ backgroundImage: "var(--hero-copy-shade), linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%), linear-gradient(90deg, rgba(42, 29, 19, 0.5) 0%, rgba(42, 29, 19, 0.5) 100%)" }} data-name="Overlay" />
      <Navigation logo="/figma/image34-8e54cf5cab.webp" chevron="/figma/frame-99a7e2e4ed.svg" arrow="/figma/frame1-f03e1c299c.svg" tracking={false} />
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[18px] items-start not-italic overflow-clip px-[100px] relative shrink-0 w-full" data-node-id="154:237" data-name="Hero content">
        <div className="content-stretch flex gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 text-[0.875rem] whitespace-nowrap" data-node-id="154:238" data-name="Frame">
          <Link href="/" className="font-[Poppins] font-medium relative shrink-0 text-[rgba(249,243,232,0.75)]" data-node-id="154:239">
            Home
          </Link>
          <p className="font-[Poppins] font-medium relative shrink-0 text-[#fe8e01]" data-node-id="154:240">
            /
          </p>
          <p className="font-[Poppins] font-semibold relative shrink-0 text-[#f9f3e8]" data-node-id="154:241">
            Climbing
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="154:242" data-name="Frame">
          <p className="font-['Kaushan_Script'] leading-[1.2] relative shrink-0 text-[#fe8e01] text-[2.75rem]" data-node-id="154:243">
            Reach the roof of Africa
          </p>
          <h1 className="font-[Sigmar] leading-[0] relative shrink-0 text-[#f9f3e8] text-[4.5rem]" data-node-id="154:244">
            <span className="block leading-[1.02] mb-0">Climb Kilimanjaro</span>{' '}
            <span className="block">
              <span className="leading-[1.02]">{`& `}</span>
              <span className="leading-[1.02] text-[#fe8e01]">Mount Meru</span>
            </span>
          </h1>
        </div>
        <p className="font-[Poppins] font-normal leading-[1.6] relative shrink-0 text-[1.1875rem] text-[rgba(249,243,232,0.88)] w-[600px]" data-node-id="154:245">{`You don't need to be an expert climber to stand on the top of Africa. With a skilled guide and the right route, the summit is within reach.`}</p>
        <div className="content-stretch flex gap-[12px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="154:246" data-name="Hero stats">
          <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.14)] border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex flex-col items-start overflow-clip px-[22px] py-[14px] relative rounded-[20px] shrink-0" data-node-id="154:247" data-name="Frame">
            <p className="font-[Sigmar] relative shrink-0 text-[1.625rem] text-white" data-node-id="154:248">
              5,895 m
            </p>
            <p className="font-[Poppins] font-medium relative shrink-0 text-[0.8125rem] text-[rgba(249,243,232,0.8)]" data-node-id="154:249">
              Kilimanjaro summit
            </p>
          </div>
          <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.14)] border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex flex-col items-start overflow-clip px-[22px] py-[14px] relative rounded-[20px] shrink-0" data-node-id="154:250" data-name="Frame">
            <p className="font-[Sigmar] relative shrink-0 text-[1.625rem] text-white" data-node-id="154:251">
              4,566 m
            </p>
            <p className="font-[Poppins] font-medium relative shrink-0 text-[0.8125rem] text-[rgba(249,243,232,0.8)]" data-node-id="154:252">
              Mount Meru summit
            </p>
          </div>
          <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.14)] border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex flex-col items-start overflow-clip px-[22px] py-[14px] relative rounded-[20px] shrink-0" data-node-id="154:253" data-name="Frame">
            <p className="font-[Sigmar] relative shrink-0 text-[1.625rem] text-white" data-node-id="154:254">
              3–9 days
            </p>
            <p className="font-[Poppins] font-medium relative shrink-0 text-[0.8125rem] text-[rgba(249,243,232,0.8)]" data-node-id="154:255">
              Climbs on offer
            </p>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[120px] items-center justify-center left-0 top-[725px] w-[1440px]" data-node-id="110:2942">
        <div className="flex-none rotate-180">
          <div className="h-[120px] relative w-[1440px]" data-name="Divider/Brush edge">
            <Image src={"/figma/divider-brush-edge-bbc9287cc4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={1440} height={120} unoptimized  />
          </div>
        </div>
      </div>
    </div>
  );
}
