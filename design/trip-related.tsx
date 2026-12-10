import { HeadingScriptTitle } from '../components/section-heading';
import Image from 'next/image';
import { CatalogTripCard } from './catalog-trip-card';
import type { ItineraryCard } from '../content/itineraries';

export default function SectionYouMightAlsoLike({ trips }: { trips: ItineraryCard[] }) {
  if (!trips.length) return null;
  return (
    <section id="related-itineraries" className={"content-stretch flex flex-col gap-[40px] items-start pb-[40px] pt-[170px] px-[100px] relative w-full"} data-node-id="145:402" data-name="Section/You might also like">
      <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="145:403" data-name="Frame">
        <HeadingScriptTitle highlight="also like" className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[620px]" script="More adventures" title="You might also like" />
        <a href={"/safaris"} className={"bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} data-name={"Button/Plan your trip"} >
          <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="145:408">
            View all itineraries
          </p>
          <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="145:409" data-name="Frame">
            <div className="relative shrink-0 size-[18px]" data-node-id="145:410" data-name="Frame">
              <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
            </div>
          </div>
        </a>
      </div>
      <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="145:412" data-name="Row">
        {trips.map(trip => <CatalogTripCard key={trip.slug} trip={trip} />)}
      </div>
    </section>
  );
}
