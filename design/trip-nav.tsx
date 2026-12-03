import { ItineraryTabs } from '../components/itinerary-tabs';
import { InquiryLink } from '../components/inquiry';
import Image from 'next/image';
import type { Itinerary } from '../content/itineraries';
import { maraHeading, maraSlug } from '../content/mara-river';

export default function AnchorBarSticky({ trip }: { trip: Itinerary }) {
  return (
    <nav className={"trip-nav content-stretch flex items-start pt-[10px] px-[100px] sticky top-0 z-10 w-full"} data-node-id="143:243" data-name="Anchor bar (sticky)" aria-label="Itinerary sections">
      <div className="trip-nav-inner bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip pl-[10px] pr-[8px] py-[8px] relative rounded-[999px] shadow-[0px_14px_36px_-8px_rgba(42,29,19,0.07)]" data-node-id="143:244" data-name="Frame">
        <ItineraryTabs hasItinerary={trip.stages.length > 0} />
        <div className="trip-nav-actions content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0" data-node-id="143:256" data-name="Frame">
          <div className="trip-nav-price [word-break:break-word] content-stretch flex gap-[6px] items-baseline leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="143:257" data-name="Frame">
            <p className="font-[Poppins] font-normal relative shrink-0 text-[0.8125rem] text-[rgba(42,29,19,0.6)]" data-node-id="143:258">
              {trip.price ? 'From' : 'Price'}
            </p>
            <p className="font-[Sigmar] relative shrink-0 text-[#2a1d13] text-[1.375rem]" data-node-id="143:259">
              {trip.price ? '$' + trip.price.toLocaleString('en-US') : 'On request'}
            </p>
          </div>
          <InquiryLink className={"trip-nav-cta bg-[#fe8e01] content-stretch flex gap-[18px] items-center overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0"} trip={trip.slug === maraSlug ? maraHeading(trip) : trip.title}>
            <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="143:261">
              Start planning
            </p>
            <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="143:262" data-name="Frame">
              <div className="relative shrink-0 size-[18px]" data-node-id="143:263" data-name="Frame">
                <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
              </div>
            </div>
          </InquiryLink>
        </div>
      </div>
    </nav>
  );
}
