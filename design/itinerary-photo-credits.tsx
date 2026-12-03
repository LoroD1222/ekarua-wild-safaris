import { photoLicenses, type ItineraryPhoto } from '../content/itineraries';

export function ItineraryPhotoCredits({ photos }: { photos: readonly ItineraryPhoto[] }) {
  const credits = new Map(photos.flatMap(({ src, alt, credit }) => credit ? [[src, { alt, ...credit }] as const] : []));
  if (!credits.size) return null;

  return (
    <details className="w-full text-sm text-[var(--ink)]">
      <summary className="w-fit py-2 underline underline-offset-4">Photo credits</summary>
      <ul className="mt-2 grid list-disc gap-2 pl-5">
        {Array.from(credits, ([src, credit]) => (
          <li key={src}>
            <a href={credit.source} className="underline underline-offset-2">{credit.alt}</a>
            {' by '}{credit.author}{' · '}
            <a href={photoLicenses[credit.license]} className="underline underline-offset-2">{credit.license}</a>
            {' · Resized as WebP and cropped for display'}
          </li>
        ))}
      </ul>
    </details>
  );
}
