import { DesktopPhoto } from './desktop-photo';

const tripadvisorPhotoListing = 'https://www.tripadvisor.com.ph/Attraction_Review-g23739517-d34311058-Reviews-Ekarua_Wild_Safaris-Arusha_Chini_Kilimanjaro_Region.html';

type ReviewPhoto = { src: string; alt: string; position?: string; desktopSrc?: string };

const reviewPhotos = {
  john: [
    { src: '/figma/card-destination-serengeti-b77f6bb0e7.webp', alt: 'Safari vehicle beside lions on the Serengeti plains' },
    { src: '/figma/photo1-4e4308144c.webp', alt: 'Travelers sharing a picnic lunch on safari' },
  ],
  aaron: [
    { src: '/reviews/tripadvisor-travelers.webp', alt: 'Travelers gathered during a safari', position: 'center 30%', desktopSrc: '/figma/photo2-07abf0b5f8.webp' },
    { src: '/figma/photo3-1b40720302.webp', alt: 'Travelers eating at outdoor tables under the trees' },
  ],
  elly: [
    { src: '/figma/photo4-d6d4354be9.webp', alt: 'Sunset beside a tent at a safari camp' },
    { src: '/reviews/tripadvisor-lions.webp', alt: 'A lioness and cubs beside an Ekarua safari vehicle', position: 'center 65%' },
  ],
} satisfies Record<string, ReviewPhoto[]>;

export function ReviewPhotos({ reviewer, homeDesktop = false }: { reviewer: keyof typeof reviewPhotos; homeDesktop?: boolean }) {
  const photos: readonly ReviewPhoto[] = reviewPhotos[reviewer];
  return (
    <div className="grid w-full shrink-0 grid-cols-2 gap-3" data-name="Safari photos">
      {photos.map(({ src, alt, position, desktopSrc }) => (
        <div key={src} className="relative aspect-square overflow-clip rounded-[22px] sm:aspect-auto sm:h-[180px]">
          <DesktopPhoto src={src} desktopSrc={homeDesktop ? desktopSrc : undefined} alt={alt} fill sizes="(max-width: 980px) 45vw, (max-width: 1920px) 14vw, 270px"
            className="object-cover" style={{ objectPosition: position }} />
        </div>
      ))}
    </div>
  );
}

export function ReviewPhotoCredit() {
  return (
    <p className="flex min-h-14 flex-wrap items-center justify-center gap-x-1 text-xs text-[var(--cream)]">
      Safari photos from Ekarua and <a href={tripadvisorPhotoListing} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[var(--orange)]">Tripadvisor</a>
    </p>
  );
}
