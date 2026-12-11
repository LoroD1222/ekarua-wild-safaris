import { ItineraryMap } from '../components/itinerary-map';
import { TripTimeline } from '../components/trip-timeline';
import { itineraryStops, type RouteStop } from '../components/itinerary-route';
import type { MigrationDay } from './migration-days';
import { HeadingScriptTitle } from '../components/section-heading';
import { ExpandDays, ItineraryStop } from '../components/controls';
import { whatsappUrl } from '../app/site';
import Image from 'next/image';
import type { ComponentProps } from 'react';

export default function SectionItinerary({ title, days, stops = itineraryStops, path, quoteHref = '/#contact', migration = true }: {
  title: string;
  days: MigrationDay[];
  stops?: readonly RouteStop[];
  path?: ComponentProps<typeof ItineraryMap>['path'];
  quoteHref?: string;
  migration?: boolean;
}) {
  return (
    <section className={"content-stretch flex flex-col items-start pb-[100px] pt-[60px] px-[100px] relative w-full"} data-node-id="144:146" data-name="Section/Itinerary" id={"itinerary"}>
      <div className="content-stretch flex gap-[56px] items-start overflow-clip relative shrink-0 w-full" data-node-id="144:147" data-name="Columns">
        <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[400px]" data-node-id="144:148" data-name="Sidebar (sticky)">
          {!!stops.length && <div className="trip-map-rail w-full">
            <div className="bg-white border border-[rgba(42,29,19,0.06)] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip pb-[20px] pt-[14px] px-[14px] relative rounded-[28px] shrink-0 w-full" data-node-id="144:149" data-name="Route map card">
              <ItineraryMap title={title} stops={stops} path={path} dayDescriptions={days.map(day => day.paragraphs)} />
              <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip px-[8px] relative shrink-0 w-full" data-node-id="144:190" data-name="Your route">
                <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.6875rem] text-[rgba(42,29,19,0.5)] tracking-[1.32px] whitespace-nowrap" data-node-id="144:191">
                  YOUR ROUTE
                </p>
                {stops.map((stop, index) => {
                  const node = index < 4 ? 193 + index * 6 : undefined;
                  return (
                    <ItineraryStop key={`${stop.name}-${index}`} className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" label={stop.name} day={stop.targetDay ?? stop.days[0]}>
                      <div className={`${index === 0 ? 'bg-[#2a1d13]' : 'bg-[#fe8e01]'} content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[24px]`} data-node-id={node && `144:${node}`} data-name="Frame">
                        <p className="font-[Sigmar] leading-[normal] relative shrink-0 text-[0.6875rem] text-white whitespace-nowrap" data-node-id={node && `144:${node + 1}`}>{index + 1}</p>
                      </div>
                      <p className="flex-[1_0_0] font-[Poppins] font-medium leading-[normal] min-w-px relative text-[#2a1d13] text-[0.875rem]" data-node-id={node && `144:${node + 2}`}>{stop.name}</p>
                      <div className="bg-[rgba(254,142,1,0.12)] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id={node && `144:${node + 3}`} data-name="Frame">
                        <p className="font-[Poppins] font-semibold leading-[normal] relative shrink-0 text-[#c96d00] text-[0.6875rem] whitespace-nowrap" data-node-id={node && `144:${node + 4}`}>{stop.dayLabel === 'Days 1 & 7' ? 'Day 1 & 7' : stop.dayLabel}</p>
                      </div>
                    </ItineraryStop>
                  );
                })}
              </div>
            </div>
          </div>}
          <div className="bg-[#2a1d13] content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[28px] relative rounded-[28px] shrink-0 w-full" data-node-id="144:216" data-name="Plan card">
            <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic overflow-clip relative shrink-0 text-[1.625rem] w-full" data-node-id="144:217" data-name="Frame">
              <p className="font-['Kaushan_Script'] leading-[1.2] mb-[-4px] relative shrink-0 text-[#fe8e01] whitespace-nowrap" data-node-id="144:218">
                Plan this trip
              </p>
              <p className="font-[Sigmar] leading-[1.1] min-w-full relative shrink-0 text-[#f9f3e8] w-[min-content]" data-node-id="144:219">
                {migration ? 'Make this safari yours' : 'Make it yours'}
              </p>
            </div>
            <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[0.875rem] text-[rgba(249,243,232,0.75)] w-[min-content]" data-node-id="144:220">
              Change the days, the lodges or the pace. A planner in Arusha will send you a first proposal.
            </p>
            <a href={quoteHref} className={"bg-[#fe8e01] content-stretch flex items-center justify-between overflow-clip pl-[30px] pr-[8px] py-[8px] relative rounded-[999px] shrink-0 w-full"} data-name={"Button/Plan your trip"} >
              <p className="[word-break:break-word] font-['Sigmar_One'] leading-[normal] not-italic relative shrink-0 text-[1.125rem] text-white whitespace-nowrap" data-node-id="144:222">
                Request a quote
              </p>
              <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[48px]" data-node-id="144:223" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="144:224" data-name="Frame">
                  <Image src={"/figma/frame-94bd66e3a9.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
                </div>
              </div>
            </a>
            <a href={whatsappUrl} className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 min-h-[44px]" data-node-id="144:226" data-name="WhatsApp link">
              <div className="relative shrink-0 size-[18px]" data-node-id="144:227" data-name="Frame">
                <Image src={"/figma/frame2-e2013a9b23.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={18} height={18} unoptimized  />
              </div>
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[#f9f3e8] text-[0.875rem] whitespace-nowrap" data-node-id="144:229">
                Or chat with us on WhatsApp
              </p>
            </a>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px overflow-clip relative" data-node-id="144:230" data-name="Day by day">
          <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="144:231" data-name="Frame">
            <HeadingScriptTitle highlight="itinerary" className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[500px]" script="Day by day" title="Your itinerary" />
            <ExpandDays className={"text-[0.875rem] font-semibold bg-white border border-[rgba(42,29,19,0.12)] border-solid content-stretch flex gap-[8px] items-center overflow-clip px-[18px] py-[12px] relative rounded-[999px] shrink-0"} >
              <div className="relative shrink-0 size-[16px]" data-node-id="144:237" data-name="Frame">
                <Image src={"/figma/frame3-3fb6ea78cd.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
              </div>
            </ExpandDays>
          </div>
          <TripTimeline days={days} migration={migration} />
        </div>
      </div>
    </section>
  );
}
