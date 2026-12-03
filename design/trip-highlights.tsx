import { Fragment } from 'react';
import Image from 'next/image';

type Highlight = { label: string; icon: string };

const migrationHighlights: readonly Highlight[] = [
  { label: 'Mara River crossings', icon: 'frame-18209682a9' },
  { label: 'Two full days in the north', icon: 'frame-a3c71739eb' },
  { label: 'Big Five & big cats', icon: 'frame2-2859160762' },
  { label: 'A night on the crater rim', icon: 'frame3-480016e647' },
  { label: 'Ngorongoro game drive', icon: 'frame1-e4b618c306' },
];

export default function SectionHighlights({ items = migrationHighlights }: { items?: readonly Highlight[] } = {}) {
  if (!items.length) return null;
  return (
    <section id="trip-highlights" aria-labelledby="trip-highlights-heading" className="relative w-full px-[100px] pb-[60px] pt-[40px]" data-node-id="143:340" data-name="Section/Highlights">
      <div className="relative flex w-full items-start overflow-clip rounded-[32px] bg-[#2a1d13] px-[40px] py-[36px]" data-node-id="143:341" data-name="Highlights strip">
        <div className="flex w-[190px] shrink-0 flex-col items-start justify-center self-stretch" data-node-id="143:342" data-name="Frame">
          <p className="mb-[-6px] font-['Kaushan_Script'] text-[1.875rem] leading-[1.2] text-[#fe8e01]" data-node-id="143:343">Trip</p>
          <h2 id="trip-highlights-heading" className="font-[Sigmar] text-[1.75rem] text-[#f9f3e8]" data-node-id="143:344">Highlights</h2>
        </div>
        {items.map(({ label, icon }) => (
          <Fragment key={label}>
            <div aria-hidden className="h-[60px] w-px shrink-0 bg-[rgba(249,243,232,0.12)]" data-name="Rectangle" />
            <div className="flex min-w-0 flex-1 flex-col items-center gap-3 px-2.5 text-center" data-name={`Highlight/${label}`}>
              <div className="grid size-[60px] shrink-0 place-items-center rounded-full border-[1.5px] border-dashed border-[#fe8e01]" data-name={`Stamp/${label}`}>
                <div className="grid size-12 place-items-center rounded-full bg-[#efe3cf]">
                  <Image src={`/figma/${icon}.svg`} alt="" width={24} height={24} unoptimized />
                </div>
              </div>
              <p className="font-[Poppins] text-[0.875rem] font-semibold leading-[1.4] text-[#f9f3e8]">{label}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
