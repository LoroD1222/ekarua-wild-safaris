import Image from 'next/image';

export default function Frame1321315408() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative size-full" data-node-id="87:1209">
      <h1 className="[word-break:break-word] font-[Sigmar] h-[258px] leading-[0] min-w-full not-italic relative shrink-0 text-[80px] text-white tracking-[0.8px] w-[min-content]" data-node-id="78:965">
        <span className="leading-[1.1]">{`Are you ready for a `}</span>
        <span className="leading-[1.1] text-[#fe8e01]">{`Tanzanian `}</span>
        <span className="leading-[1.1]">Adventure?</span>
      </h1>
      <p className="[word-break:break-word] flex-[1_0_0] font-[Poppins] font-normal leading-[1.5] min-h-px not-italic relative text-[22px] text-white w-[519px]" data-node-id="87:1012">
        Track the Great Migration across the Serengeti with guides who know every trail.
      </p>
      <a href={"/#contact"} className={"bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Button/Plan your trip"} >
        <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[18px] text-white whitespace-nowrap" data-node-id="87:1202">
          Plan Your Trip
        </p>
        <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="87:1203" data-name="Frame">
          <div className="relative shrink-0 size-[18px]" data-node-id="87:1204" data-name="Frame">
            <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
          </div>
        </div>
      </a>
    </div>
  );
}
