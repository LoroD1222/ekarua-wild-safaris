import type { ItineraryPhoto, ItineraryStay } from './itineraries';

type StageMedia = { photo?: ItineraryPhoto; stay?: ItineraryStay };

function photoKey(src: string) {
  const url = new URL(src, 'https://local.invalid');
  if (url.pathname.startsWith('/figma/')) {
    // Exports of the same Figma asset can have different descriptive prefixes.
    const fingerprint = url.pathname.match(/-([a-f0-9]{10})\.[^.]+$/)?.[1];
    if (fingerprint) return `figma:${fingerprint}`;
  }
  if (url.hostname === 'local.invalid' || url.hostname === 'cdn.sanity.io') {
    url.search = '';
  }
  url.hash = '';
  return url.href;
}

export function uniqueStagePhotos<T extends StageMedia>(
  stages: readonly T[],
  reserved: readonly string[],
  fallback?: (stage: T) => readonly ItineraryPhoto[],
) {
  const used = new Set(reserved.map(photoKey));

  function take(photo?: ItineraryPhoto) {
    if (!photo?.src) return;
    const key = photoKey(photo.src);
    if (used.has(key)) return;
    used.add(key);
    return photo;
  }

  // Keep assigned day images before considering illustrative stays and fallbacks.
  const dayPhotos = stages.map(stage => take(stage.photo));
  const stayPhotos = stages.map(stage => take(stage.stay?.photo));

  return stages.map((stage, index) => ({
    ...stage,
    photo: dayPhotos[index] ?? fallback?.(stage).find(photo => take(photo)),
    stay: stage.stay ? { ...stage.stay, photo: stayPhotos[index] } : undefined,
  }));
}
