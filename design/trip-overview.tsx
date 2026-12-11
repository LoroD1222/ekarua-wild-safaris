import { HeadingScriptTitle } from '../components/section-heading';
import { Photo } from '../components/photo';
import Image from 'next/image';
import type { Itinerary } from '../content/itineraries';
import { itineraryOverviewFacts } from '../content/itinerary-overview';
import { maraOverview, maraSlug } from '../content/mara-river';

export const maraGallery = [
  { src: '/figma/photo1-d0246ce1d3.webp', label: 'Safari vehicles at the Serengeti entrance' },
  { src: '/figma/photo1-4e4308144c.webp', label: 'Travelers picnicking in the park' },
  { src: '/figma/photo5-5146186ca0.webp', label: 'Lions beside a safari vehicle' },
];

type Fact = { label: string; value: string; stamp: string; node: number; labelNode: number };

function FactCard({ label, value, stamp, node, labelNode }: Fact) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3 rounded-[20px] border border-[rgba(42,29,19,0.06)] bg-white py-3 pl-3 pr-3.5" data-node-id={`143:${node}`} data-name={`Fact/${label}`}>
      <div className="grid size-12 shrink-0 place-items-center rounded-full border-[1.5px] border-dashed border-[#fe8e01]" data-name={`Stamp/${label}`}>
        <div className="grid size-9 place-items-center rounded-full bg-[#efe3cf]">
          <Image src={`/figma/${stamp}.svg`} alt="" width={24} height={24} unoptimized />
        </div>
      </div>
      <div className="min-w-0 font-[Poppins] font-semibold">
        <p className="text-[0.625rem] tracking-[1.2px] uppercase text-[rgba(42,29,19,0.5)]" data-node-id={`143:${labelNode}`}>{label}</p>
        <p className="text-[0.875rem] text-[#2a1d13] [overflow-wrap:anywhere]" data-node-id={`143:${labelNode + 1}`}>{value}</p>
      </div>
    </div>
  );
}

export default function SectionOverview({ trip, managed, photos = maraGallery, note }: {
  trip: Itinerary;
  managed: boolean;
  photos?: { src: string; label: string; position?: string }[];
  note?: string;
}) {
  const migration = trip.slug === maraSlug;
  const original = migration && !managed ? maraOverview : trip.overview;
  const sentences = original.length === 1 ? original[0].split(/(?<=[.!?])\s+(?=[A-Z])/) : [];
  const midpoint = Math.ceil(sentences.length / 2);
  const overview = sentences.length >= 4 ? [sentences.slice(0, midpoint).join(' '), sentences.slice(midpoint).join(' ')] : original;
  const facts = itineraryOverviewFacts(trip);
  const topRow = [
    { label: 'Duration', value: facts.duration, stamp: 'frame-a3c71739eb', node: 274, labelNode: 281 },
    { label: 'Trip type', value: facts.type, stamp: 'frame1-e4b618c306', node: 283, labelNode: 291 },
    { label: facts.locationLabel, value: facts.locations, stamp: 'frame2-559a4f8d0f', node: 293, labelNode: 300 },
  ];
  const bottomRow = [
    { label: 'Best time', value: facts.bestTime, stamp: 'frame3-a17c716e0e', node: 303, labelNode: 310 },
    { label: 'Stay', value: facts.stay, stamp: 'frame4-bc227dc108', node: 312, labelNode: 319 },
    { label: 'Travel dates', value: facts.dates, stamp: 'frame5-ca37b8ccea', node: 321, labelNode: 327 },
  ];
  const lemosho = trip.slug === '8-days-lemosho-route';
  const heading = migration ? 'The greatest show\non earth' : lemosho ? 'Kilimanjaro via\nthe Lemosho Route'
    : trip.days === 1 ? 'What to\nexpect' : 'About this\njourney';
  const highlight = migration ? 'on earth' : lemosho ? 'the Lemosho Route' : trip.days === 1 ? 'expect' : 'journey';
  const [cover, ...thumbnails] = photos;
  return (
    <section className={"content-stretch flex gap-[64px] items-start pb-[60px] pt-[100px] px-[100px] relative w-full"} data-node-id="143:265" data-name="Section/Overview" id={"overview"}>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px overflow-clip relative" data-node-id="143:266" data-name="Left">
        <HeadingScriptTitle highlight={highlight}
          className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-full"
          script="Trip overview"
          title={heading}
        />
        {overview.map((text, index) => (
          <p className="[word-break:break-word] font-[Poppins] font-normal leading-[1.7] not-italic relative shrink-0 text-[1.0625rem] text-[rgba(42,29,19,0.8)] w-full" key={index} data-node-id={index < 2 ? `143:${270 + index}` : undefined}>{text}</p>
        ))}
        {note && <p className="border-l-[3px] border-[#fe8e01] pl-4 text-[0.9375rem] leading-relaxed">{note}</p>}
        <div className="flex w-full flex-col gap-3" data-node-id="143:272" data-name="Quick facts">
          <div className="flex w-full gap-3" data-node-id="143:273" data-name="Frame">
            {topRow.map(fact => <FactCard key={fact.node} {...fact} />)}
          </div>
          <div className="flex w-full gap-3" data-node-id="143:302" data-name="Frame">
            {bottomRow.map(fact => <FactCard key={fact.node} {...fact} />)}
          </div>
        </div>
      </div>
      {cover && <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-[520px]" data-node-id="143:329" data-name="Gallery">
        <Photo gallery={photos} className="content-stretch flex flex-col h-[360px] items-start justify-end pb-[16px] pl-[16px] relative rounded-[28px] shrink-0 w-full" src={cover.src} label={migration ? 'Serengeti itinerary photo' : cover.label}>
          <Image src={cover.src} alt={cover.label} className="object-cover pointer-events-none rounded-[28px]" fill sizes="(max-width: 760px) 100vw, 660px" style={{ objectPosition: cover.position }} />
        </Photo>
        {!!thumbnails.length && <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="143:331" data-name="Frame">
          {thumbnails.map((photo, index) => <Photo key={photo.src} gallery={photos} className="content-stretch flex flex-[1_0_0] flex-col h-[220px] items-end justify-end min-w-px overflow-clip pb-[14px] pr-[14px] relative rounded-[24px]" src={photo.src} label={migration ? 'Serengeti itinerary photo' : photo.label}>
            <Image src={photo.src} alt={photo.label} className="object-cover pointer-events-none rounded-[24px]" fill sizes="(max-width: 760px) 100vw, 330px" style={{ objectPosition: photo.position }} />
            {index === thumbnails.length - 1 && <div className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.25)] border border-[rgba(255,255,255,0.5)] border-solid content-stretch flex gap-[8px] items-center overflow-clip px-[14px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="143:334" data-name="View photos">
              <div className="relative shrink-0 size-[16px]" data-node-id="143:335" data-name="Frame">
                <Image src={"/figma/frame6-93beab070f.svg"} alt={""} className={"absolute block inset-0 max-w-none size-full"} width={16} height={16} unoptimized  />
              </div>
              <p className="[word-break:break-word] font-[Poppins] font-semibold leading-[normal] not-italic relative shrink-0 text-[0.8125rem] text-white whitespace-nowrap" data-node-id="143:339">
                View all photos
              </p>
            </div>}
          </Photo>)}
        </div>}
      </div>}
    </section>
  );
}
