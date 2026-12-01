import Image from 'next/image';
import { photoUrl, tripPrice, tripUrl, type Itinerary } from '../content/itineraries';

const covers: Record<string, string> = {
  'wildebeest-migration-mara-river-crossing': '/figma/card-itinerary-wildebeest-migration-mara-river-crossing-a8c945bee0.webp',
  '3-days-serengeti-ngorongoro-classic-safari': '/figma/card-itinerary-serengeti-ngorongoro-classic-safari-440d095232.webp',
  '4-days-tanzanias-iconic-safari-circuit': '/figma/card-itinerary-tanzanias-iconic-safari-circuit-ffbb0317d8.webp',
  '7-days-luxury-fly-in-safari': '/figma/photo1-64172186c4.webp',
  '8-days-safari-wildebeest-calving-ndutu-area': '/figma/card-itinerary-safari-wildebeest-calving-ndutu-area-6ad329f72c.webp',
  '7-days-romantic-safari-and-beach-escape': '/figma/card-itinerary-romantic-safari-and-beach-escape-386b99fd3d.webp',
  '8-days-lemosho-route': '/figma/card-route-lemosho-route-c5bc775cb9.webp',
  '7-days-machame-route': '/figma/card-itinerary-machame-route-7f4a06f276.webp',
  '4-days-wildlife-bushmen-experience': '/figma/card-itinerary-wildlife-bushmen-experience-a34ab8b425.webp',
};

export function CatalogTripCard({ trip }: { trip: Itinerary }) {
  const cover = covers[trip.slug];
  return (<a href={tripUrl(trip)} className={"content-stretch flex flex-[1_0_0] flex-col h-[500px] items-start justify-between min-w-px overflow-clip p-[22px] relative rounded-[28px]"} data-name={'Card/Itinerary – ' + trip.title} >
              <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[28px]">
                <Image src={cover ?? photoUrl(trip.hero)} alt="" className={"absolute max-w-none object-cover rounded-[28px] size-full"} width={2400} height={1800} sizes="(max-width: 760px) 100vw, 660px"  />
                <div className="absolute inset-0 rounded-[28px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(42, 29, 19, 0.25) 0%, rgba(42, 29, 19, 0) 35%, rgba(42, 29, 19, 0.45) 62%, rgba(42, 29, 19, 0.95) 100%)" }} />
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-name="Frame">
                <div className="backdrop-blur-[7px] bg-[rgba(42,29,19,0.68)] border border-[rgba(255,255,255,0.45)] border-solid content-stretch flex h-[36px] items-center overflow-clip px-[16px] relative rounded-[999px] shrink-0" data-name="Category chip">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[11px] text-white tracking-[0.88px] whitespace-nowrap">
                    {trip.category.toUpperCase()}
                  </p>
                </div>
                <div className="bg-[#fe8e01] content-stretch flex gap-[6px] h-[36px] items-center overflow-clip pl-[14px] pr-[16px] relative rounded-[999px] shrink-0" data-name="Days pill">
                  <div className="relative shrink-0 size-[15px]" data-name="Frame">
                    <Image src={"/figma/frame1-5eacee2a16.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={15} height={15} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Sigmar] leading-[normal] not-italic relative shrink-0 text-[15px] text-[#2a1d13] whitespace-nowrap">
                    {trip.days} {trip.days === 1 ? 'Day' : 'Days'}
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-name="Content">
                <h2 className="[word-break:break-word] font-[Sigmar] leading-[1.1] min-w-full not-italic relative shrink-0 text-[#f9f3e8] text-[26px] w-[min-content]">
                  {trip.title}
                </h2>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-name="Frame">
                    <Image src={"/figma/frame2-88e3e24ab4.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap">
                    {tripPrice(trip)}
                  </p>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Frame">
                  <div className="relative shrink-0 size-[16px]" data-name="Frame">
                    <Image src={"/figma/frame3-082dcc6e7a.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
                  </div>
                  <p className="[word-break:break-word] font-[Poppins] font-normal leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.85)] whitespace-pre">{trip.destination.slice(0, 2).join(' · ')}</p>
                </div>
                <div className="bg-[rgba(255,255,255,0.2)] h-px relative shrink-0 w-full" data-name="Rectangle" />
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-name="Frame">
                  <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white tracking-[1.3px] whitespace-nowrap">
                    VIEW ITINERARY
                  </p>
                  <div className="bg-[#fe8e01] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[44px]" data-name="Frame">
                    <div className="relative shrink-0 size-[18px]" data-name="Frame">
                      <Image src={"/figma/frame3-fc3170582e.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                    </div>
                  </div>
                </div>
              </div>
  </a>);
}
