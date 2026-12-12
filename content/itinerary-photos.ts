import { photoLabels, photoUrl, stagePhotoOptions, type Itinerary, type ItineraryPhoto, type ItineraryStay } from './itineraries';

type StageMedia = { photo?: ItineraryPhoto; stay?: ItineraryStay };

function photoKey(src: string) {
  const url = new URL(src, 'https://local.invalid');
  // These exports use different names for the same view of Kilimanjaro.
  if (url.pathname === '/itinerary/kilimanjaro-horombo.webp') return 'figma:33a654e97b';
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

const photo = (key: string): ItineraryPhoto => ({ src: photoUrl(key), alt: photoLabels[key] });

const kilimanjaroGallery = [
  { src: '/figma/card-destination-kilimanjaro-33a654e97b.webp', alt: 'Mount Kilimanjaro above the moorland' },
  { src: '/figma/card-route-northern-circuit-route-e2ffa3f33c.webp', alt: 'Trekkers on the Kilimanjaro moorland trail' },
  { src: '/figma/card-route-rongai-route-0dea9714c2.webp', alt: 'Kilimanjaro’s snowy summit above the clouds' },
  { src: '/figma/card-route-umbwe-route-d891fca4ab.webp', alt: 'Kilimanjaro rising behind the foothills' },
  photo('kilimanjaro-landscape'),
  photo('kilimanjaro-hikers'),
];

const arushaGallery = [
  photo('arusha-mount-meru'),
  { src: '/figma/climbing-frame2-08b744f189.webp', alt: 'View toward Kilimanjaro from the Mount Meru crater rim' },
  photo('mount-meru-hikers'),
  ...kilimanjaroGallery,
];

const culturalGallery = [
  { src: '/figma/card-experience-category4-f9ccf5c33d.webp', alt: 'Maasai hosts and travelers together on a cultural visit' },
  { src: '/figma/card-itinerary-wildlife-bushmen-experience-a34ab8b425.webp', alt: 'Travelers meeting local hosts during a cultural visit' },
  ...arushaGallery,
];

const safariGallery = [
  { src: '/figma/photo-05d389f384.webp', alt: 'A herd of zebras crossing a river' },
  { src: '/figma/hero-eddd2038ad.webp', alt: 'An elephant beneath an acacia tree' },
  { src: '/figma/card-experience-category1-8a108cdf4c.webp', alt: 'A safari vehicle on the plains in the early morning' },
  { src: '/figma/giraffes-and-zebras-grazing-in-lush-african-landsc20260922143611utc2-a9dc02fd7e.webp', alt: 'A zebra in golden evening light' },
  photo('serengeti-giraffe'),
  photo('serengeti-herd-landscape'),
];

const zanzibarGallery = [
  { src: '/figma/island-story-beaches.webp', alt: 'Aerial view of the coastline on Zanzibar' },
  { src: '/figma/island-story-stone-town.webp', alt: 'Stone Town seen from the water' },
  { src: '/figma/island-story-spice-and-flavour.webp', alt: 'Palm trees in Zanzibar' },
  { src: '/figma/card-destination-zanzibar-79f83192b0.webp', alt: 'Sailing dhows beside a white-sand beach in Zanzibar' },
  photo('zanzibar-muyuni-landscape'),
  photo('zanzibar-stone-town-dhow'),
];

export function tripOverviewPhotos(trip: Itinerary, locations: readonly string[], reserved: readonly string[]) {
  const category = trip.category === 'Kilimanjaro' ? kilimanjaroGallery
    : trip.category === 'Mount Meru' ? arushaGallery
    : trip.category === 'Zanzibar' ? zanzibarGallery
    : trip.category === 'Cultural' ? culturalGallery
    : trip.category === 'Day trips' && !trip.destination.includes('Mikumi') ? arushaGallery
    : safariGallery;
  const regional = trip.destination.includes('Zanzibar') ? zanzibarGallery : [];
  const exact = locations.flatMap(stagePhotoOptions);
  const candidates = [...exact, ...regional, ...category];
  return uniqueStagePhotos(candidates.map(photo => ({ photo })), reserved)
    .flatMap(({ photo }) => photo ? [{ src: photo.src, label: photo.alt, position: photo.position }] : [])
    .slice(0, 3);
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
    if (used.has(key) && !photo.uploaded) return;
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
