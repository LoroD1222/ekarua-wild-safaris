import records from './itineraries.json';
import type { RouteStop } from '../components/itinerary-route';
import { itineraryMeals } from './itinerary-options';
import type { ItineraryHighlight } from './itinerary-highlights';

export const photoLicenses = {
  'Public domain': 'https://creativecommons.org/publicdomain/mark/1.0/',
  'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
} as const;
type PhotoCredit = { author: string; source: string; license: keyof typeof photoLicenses };
export type ItineraryPhoto = { src: string; alt: string; position?: string; uploaded?: boolean; credit?: PhotoCredit };
export type ItineraryMeal = typeof itineraryMeals[number];
export type ItineraryStay = { lodge: string; area?: string; description?: string; photo?: ItineraryPhoto; caption?: string };
export type ItineraryStage = {
  label: string;
  name: string;
  paragraphs: string[];
  place?: string;
  photo?: ItineraryPhoto;
  meals?: ItineraryMeal[];
  note?: string;
  stay?: ItineraryStay;
  accommodationNote?: string;
};
export type ItineraryCard = Pick<(typeof records)[number], 'slug' | 'title' | 'category' | 'days' | 'destination' | 'price' | 'alsoListedUnder'> & {
  hero?: string;
  coverAlt?: string;
  cover?: ItineraryPhoto;
};
export type Itinerary = ItineraryCard & {
  source?: string;
  overview: string[];
  stages: ItineraryStage[];
  included: string[];
  excluded: string[];
  summary?: string;
  routeStops?: RouteStop[];
  highlights?: ItineraryHighlight[];
};

export const itineraries: Itinerary[] = records
  .toSorted((first, second) => Number(Boolean(first.source)) - Number(Boolean(second.source)))
  .map(({ routeStops, stages, ...trip }) => ({
    ...trip,
    routeStops: routeStops?.map(({ coordinates: [latitude, longitude], ...stop }) => ({
      ...stop,
      coordinates: [latitude, longitude],
    })),
    stages: stages.map(stage => ({
      ...stage,
      meals: 'meals' in stage
        ? stage.meals?.filter((meal): meal is ItineraryMeal => itineraryMeals.some(option => option === meal))
        : undefined,
    })),
  }));
export const classicSafariSlug = '3-days-serengeti-ngorongoro-classic-safari';
export const tripUrl = (trip: Pick<ItineraryCard, 'slug'>) => '/safaris/' + trip.slug;
export function isZanzibarTrip(trip: ItineraryCard) {
  return trip.category === 'Zanzibar'
    || (trip.alsoListedUnder ?? []).includes('Zanzibar')
    || trip.destination.includes('Zanzibar');
}
export const tripDuration = (trip: Pick<ItineraryCard, 'days'>) => trip.days + (trip.days === 1 ? ' day' : ' days');
export const tripPrice = (trip: Pick<ItineraryCard, 'price'>) => trip.price ? 'From $' + trip.price.toLocaleString('en-US') + ' pp' : 'Price on request';
const operatorPhotos: Record<string, string> = {
  'tarangire-guests': '/figma/card-destination-tarangire-a4f320f7c5.webp',
  'eyasi-visit': '/figma/card-itinerary-wildlife-bushmen-experience-a34ab8b425.webp',
};
export const photoUrl = (key: string) => operatorPhotos[key] ?? '/itinerary/' + key + '.webp';

function commonsCover(key: string, alt: string, author: string, file: string, license: PhotoCredit['license'], position?: string): ItineraryPhoto {
  return { src: photoUrl(key), alt, position, credit: {
    author, source: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file), license,
  } };
}

export const lemoshoCover = commonsCover('lemosho-camp', 'Tented camp on the Lemosho Route below Kilimanjaro',
  'Lemosho.net', 'Camp_on_Lemosho.jpg', 'Public domain', 'center 68%');

export const photoLabels: Record<string, string> = {
  'tarangire-guests': 'Safari guests beside a baobab in Tarangire',
  'eyasi-visit': 'Guests and hosts on the Wildlife & Bushmen Experience',
  'arusha-mount-meru': 'Mount Meru above the Arusha region',
  'tarangire-elephants': 'Elephants in baobab country',
  'lake-manyara-flamingos': 'Flamingos over the lake',
  'serengeti-giraffe': 'A giraffe on the Serengeti plains',
  'serengeti-herd-landscape': 'Zebras and wildebeest in the Serengeti',
  'ngorongoro-elephant': 'A young elephant resting in the grass',
  'mount-meru-hikers': 'Hikers on the Mount Meru crater rim',
  'kilimanjaro-landscape': 'Mount Kilimanjaro and its foothills',
  'kilimanjaro-hikers': 'Hikers on Mount Kilimanjaro',
  'kilimanjaro-horombo': 'The trail near Horombo Huts, Kilimanjaro',
  'nyerere-waterhole-wildlife': 'Wildlife gathered at a waterhole',
  'mikumi-vulture': 'A vulture taking flight over grassland',
  'ruaha-elephants': 'Elephants in dry bushland',
  'zanzibar-stone-town-dhow': 'A dhow off Stone Town, Zanzibar',
  'zanzibar-muyuni-landscape': 'Muyuni Beach on Zanzibar',
};

const routeCovers: Record<string, ItineraryPhoto> = {
  '3-days-serengeti-ngorongoro-classic-safari': { src: '/figma/card-itinerary-serengeti-ngorongoro-classic-safari-440d095232.webp', alt: 'A pride of lions near a safari vehicle' },
  '4-days-tanzanias-iconic-safari-circuit': { src: '/figma/card-itinerary-tanzanias-iconic-safari-circuit-ffbb0317d8.webp', alt: 'Travelers arriving at the entrance to Serengeti National Park' },
  '7-days-romantic-safari-and-beach-escape': { src: '/figma/card-destination-zanzibar-79f83192b0.webp', alt: 'Dhows by a white-sand beach in Zanzibar' },
  '7-days-luxury-fly-in-safari': { src: '/figma/hero-eddd2038ad.webp', alt: 'An elephant beneath an acacia on the Tanzanian savanna' },
  '8-days-lemosho-route': lemoshoCover,
  '7-days-machame-route': { src: '/figma/card-itinerary-machame-route-7f4a06f276.webp', alt: 'Trekkers with the Tanzanian flag at the Uhuru Peak summit sign' },
  '6-days-marangu-route': { src: '/figma/card-route-marangu-route-17029fc4cd.webp', alt: 'Trekkers beside mountain huts on Kilimanjaro' },
  '6-days-umbwe-route-kilimanjaro-trek': { src: '/figma/card-route-umbwe-route-d891fca4ab.webp', alt: 'Kilimanjaro rising above the foothills' },
  '7-days-rongai-route': { src: '/figma/card-route-rongai-route-0dea9714c2.webp', alt: 'Kilimanjaro’s snow-covered summit above the clouds' },
  '9-days-northern-circuit-route': { src: '/figma/card-route-northern-circuit-route-e2ffa3f33c.webp', alt: 'Hikers on the moorland trail below Kilimanjaro' },
  '3-days-longido-maasai-cultural-tours': { src: '/figma/card-experience-category4-f9ccf5c33d.webp', alt: 'Maasai hosts and visitors standing together' },
  '4-days-tanzania-cultural-adventure-tour': { src: '/figma/card-itinerary-wildlife-bushmen-experience-a34ab8b425.webp', alt: 'Travelers meeting local hosts during a cultural visit' },
  '4-days-wildlife-bushmen-experience': { src: '/figma/card-destination-tarangire-a4f320f7c5.webp', alt: photoLabels['tarangire-guests'] },
  '4-days-tanzania-safari': { src: '/figma/card-destination-ngorongoro-98ae6efefb.webp', alt: 'Herds grazing on the Ngorongoro Crater floor' },
  '8-days-safari-wildebeest-calving-ndutu-area': commonsCover('ndutu-wildebeest', 'A wildebeest herd near Ndutu Lodge',
    'Christoph Strässler', 'Gnu_herd_near_Ndutu_Lodge,_Serengeti_(17054675145).jpg', 'CC BY-SA 2.0'),
  '8-days-grumeti-river-migration-safaris-serengeti-great-migration-tanzania': { src: '/figma/card-experience-category2-a2e381dfdf.webp', alt: 'Zebras and wildebeest gathering at the water' },
  'exclusive-9-day-wildebeest-river-crossing-safari': { src: '/figma/photo-05d389f384.webp', alt: 'Zebras crossing a river during the Great Migration' },
  '9-days-wildebeest-migration-safari-in-kenya': commonsCover('maasai-mara-wildebeest', 'Wildebeest in the Maasai Mara, Kenya',
    'DEMOSH', 'Wildebeests_in_the_Masaai_Mara.jpg', 'CC BY 2.0'),
  'arusha-city-tour-full-day': commonsCover('arusha-market', 'Stalls at the market in Arusha',
    'neiljs', 'Arusha_Market.jpg', 'CC BY 2.0'),
  'chemka-hot-spring': commonsCover('chemka-hot-spring', 'Clear water beneath the trees at Chemka Hot Spring',
    'Daniel Msirikale', 'Chemka_Hotsrings_4.jpg', 'CC BY-SA 4.0', 'center 70%'),
  'lake-chala': commonsCover('lake-chala', 'Aerial view of Lake Chala inside its crater',
    'Hansbaer', 'Lake_Chala_Aerial.jpg', 'CC BY-SA 3.0', 'center 63%'),
  'materuni-waterfalls-tour-tanzania': commonsCover('materuni-waterfalls', 'Materuni Waterfall near Kilimanjaro',
    'Daniel Msirikale', 'Materuni_Falls_1.jpg', 'CC BY-SA 4.0', 'center 62%'),
  'napuru-waterfalls': commonsCover('napuru-waterfalls', 'Napuru Waterfall framed by fern fronds',
    'Agness Abubakar Saidi', 'Napuru_Waterfall_framed_by_fern_fronds,_Arusha.jpg', 'CC0 1.0'),
  'serval-wildlife': commonsCover('serval-tarangire', 'A serval photographed in Tarangire National Park',
    'Diego Delso', 'Serval_(Leptailurus_serval),_parque_nacional_de_Tarangire,_Tanzania,_2024-05-25,_DD_56.jpg', 'CC BY-SA 4.0'),
  '4-days-mount-meru-trekking': { src: '/figma/climbing-frame2-08b744f189.webp', alt: 'View toward Kilimanjaro from the Mount Meru crater rim' },
  '4-days-mikumi-np-nyerere-national-park': commonsCover('mikumi-hippos', 'Hippopotamuses resting in the water at Mikumi National Park',
    'Rasheedhrasheed', 'Hippopotamuses_Submerged_in_Water.jpg', 'CC BY-SA 4.0'),
  '10-days-southern-tanzania-safari-mikumi-ruaha-selous': commonsCover('rufiji-river', 'The Rufiji River in the Selous landscape',
    'Awinch1001', 'Rufiji_River_Selous_Game_Reserve.jpg', 'CC0 1.0'),
  '12-days-southern-tanzania-safari-mikumi-ruaha-selous': commonsCover('ruaha-lioness', 'A lioness in Ruaha National Park',
    'Ulf Rydin', 'Ruaha_lioness.jpg', 'CC BY-SA 3.0'),
  '6-day-dream-honeymoon-safari': { src: '/figma/card-experience-category1-8a108cdf4c.webp', alt: 'A safari vehicle on the plains in the early morning light' },
  '7-day-honeymoon-safari-adventure': { src: photoUrl('ngorongoro-elephant'), alt: photoLabels['ngorongoro-elephant'] },
  '4-days-zanzibar-honeymoon-tour': { src: '/figma/island-story-beaches.webp', alt: 'Aerial view of a beach on Zanzibar with turquoise water' },
  '5-days-zanzibar-beach-tour': { src: photoUrl('zanzibar-stone-town-dhow'), alt: photoLabels['zanzibar-stone-town-dhow'] },
};

export function tripCover(trip: ItineraryCard): ItineraryPhoto {
  if (trip.cover) return trip.cover;
  const key = trip.hero || 'serengeti-herd-landscape';
  const imported = routeCovers[trip.slug] ?? { src: photoUrl(key), alt: photoLabels[key] || trip.title };
  const alt = trip.coverAlt?.trim();
  return alt ? { ...imported, alt } : imported;
}

const locations: [string, RegExp, [number, number]][] = [
  ['Arusha', /\bArusha\b/i, [-3.3869, 36.683]],
  ['Tarangire', /Tarangire/i, [-3.8333, 36.0]],
  ['Lake Eyasi', /Lake Eyasi/i, [-3.65, 35.05]],
  ['Serengeti', /Serengeti/i, [-2.4426, 34.8218]],
  ['Ngorongoro Crater', /Ngorongoro/i, [-3.2028, 35.4788]],
  ['Ndutu', /Ndutu/i, [-3.0, 34.98]],
  ['Stone Town', /Stone Town/i, [-6.1622, 39.1921]],
  ['Shira 1', /Shira 1/i, [-3.01283, 37.22938]],
  ['Shira 2', /Shira 2/i, [-3.0352, 37.2626]],
  ['Mti Mkubwa', /Mti Mkubwa/i, [-2.99674, 37.1752]],
  ['School Hut', /School Hut/i, [-3.067, 37.42]],
  ['Uhuru Peak', /Uhuru/i, [-3.07641, 37.354]],
  ['Mweka Gate', /Mweka Gate/i, [-3.21954, 37.34156]],
];

export function tripStops(trip: Itinerary): RouteStop[] {
  if (trip.routeStops) return trip.routeStops;
  if (trip.slug === classicSafariSlug && trip.days === 3) return [
    { name: 'Arusha', coordinates: [-3.3869, 36.683], dayLabel: 'Days 1 & 3', days: [1, 3] },
    { name: 'Central Serengeti', coordinates: [-2.4426, 34.8218], dayLabel: 'Days 1–3', days: [1, 2, 3] },
    { name: 'Ngorongoro Crater', coordinates: [-3.2028, 35.4788], dayLabel: 'Day 3', days: [3] },
  ];
  if (trip.slug === '4-days-wildlife-bushmen-experience') return [
    { name: 'Tarangire National Park', coordinates: [-3.8333, 36], dayLabel: 'Days 1–2', days: [1, 2] },
    { name: 'Lake Eyasi', coordinates: [-3.65, 35.05], dayLabel: 'Days 3–4', days: [3, 4] },
  ];
  const result: RouteStop[] = [];
  for (const [name, pattern, coordinates] of locations) {
    const days = trip.stages.filter(stage => /^Day \d+$/i.test(stage.label) && pattern.test(stage.name))
      .map(stage => Number(stage.label.slice(4)));
    if (days.length) result.push({ name, coordinates, days, dayLabel: (days.length === 1 ? 'Day ' : 'Days ') + days.join(', ') });
  }
  return result.sort((a, b) => a.days[0] - b.days[0]);
}

const stagePhotoMatches: [RegExp, readonly string[]][] = [
  [/arrival and tarangire/i, ['tarangire-guests', 'tarangire-elephants']], [/lake eyasi.*hadza/i, ['eyasi-visit']],
  [/stone town/i, ['zanzibar-stone-town-dhow']], [/zanzibar|beach relaxation/i, ['zanzibar-muyuni-landscape']],
  [/ngorongoro/i, ['ngorongoro-elephant']], [/tarangire/i, ['tarangire-elephants']], [/manyara/i, ['lake-manyara-flamingos']],
  [/serengeti/i, ['serengeti-giraffe', 'serengeti-herd-landscape']],
  [/ruaha/i, ['ruaha-elephants']], [/nyerere|selous/i, ['nyerere-waterhole-wildlife']],
  [/mikumi/i, ['mikumi-vulture']], [/horombo/i, ['kilimanjaro-horombo']], [/uhuru|shira|barranco/i, ['kilimanjaro-hikers']],
  [/miriakamba|saddle hut/i, ['mount-meru-hikers']], [/arusha/i, ['arusha-mount-meru']],
];

export function stagePhotoOptions(name: string): ItineraryPhoto[] {
  const destination = name.split(/\s+to\s+|\s+–\s+/i).at(-1) || name;
  const keys = stagePhotoMatches.find(([pattern]) => pattern.test(destination))?.[1] ?? [];
  return keys.map(key => ({ src: photoUrl(key), alt: photoLabels[key] }));
}
