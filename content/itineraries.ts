import records from './itineraries.json';
import type { RouteStop } from '../components/itinerary-route';
import type { itineraryMeals } from './itinerary-options';

export type ItineraryPhoto = { src: string; alt: string; position?: string };
export type ItineraryMeal = typeof itineraryMeals[number];
export type ItineraryStay = { lodge: string; area?: string; photo?: ItineraryPhoto; caption?: string };
export type ItineraryStage = {
  label: string;
  name: string;
  paragraphs: string[];
  place?: string;
  photo?: ItineraryPhoto;
  meals?: ItineraryMeal[];
  note?: string;
  stay?: ItineraryStay;
};
export type ItineraryCard = Pick<(typeof records)[number], 'slug' | 'title' | 'category' | 'days' | 'destination' | 'price' | 'alsoListedUnder'> & {
  hero?: string;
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
};

export const itineraries = records satisfies Itinerary[];
export const tripUrl = (trip: Pick<ItineraryCard, 'slug'>) => '/safaris/' + trip.slug;
export const tripDuration = (trip: Pick<ItineraryCard, 'days'>) => trip.days + (trip.days === 1 ? ' day' : ' days');
export const tripPrice = (trip: Pick<ItineraryCard, 'price'>) => trip.price ? 'From $' + trip.price.toLocaleString('en-US') + ' pp' : 'Price on request';
const operatorPhotos: Record<string, string> = {
  'tarangire-guests': '/figma/card-destination-tarangire-a4f320f7c5.webp',
  'eyasi-visit': '/figma/card-itinerary-wildlife-bushmen-experience-a34ab8b425.webp',
};
export const photoUrl = (key: string) => operatorPhotos[key] ?? '/itinerary/' + key + '.webp';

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

export function tripCover(trip: ItineraryCard): ItineraryPhoto {
  const key = trip.hero || 'serengeti-herd-landscape';
  return trip.cover ?? { src: photoUrl(key), alt: photoLabels[key] || trip.title };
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

const stagePhotos: [RegExp, string][] = [
  [/arrival and tarangire/i, 'tarangire-guests'], [/lake eyasi.*hadza/i, 'eyasi-visit'],
  [/stone town/i, 'zanzibar-stone-town-dhow'], [/zanzibar|beach relaxation/i, 'zanzibar-muyuni-landscape'],
  [/ngorongoro/i, 'ngorongoro-elephant'], [/tarangire/i, 'tarangire-elephants'], [/manyara/i, 'lake-manyara-flamingos'],
  [/serengeti|grumeti|ndutu/i, 'serengeti-giraffe'], [/ruaha/i, 'ruaha-elephants'], [/nyerere|selous/i, 'nyerere-waterhole-wildlife'],
  [/mikumi/i, 'mikumi-vulture'], [/horombo/i, 'kilimanjaro-horombo'], [/uhuru|shira|barranco/i, 'kilimanjaro-hikers'],
  [/miriakamba|saddle hut/i, 'mount-meru-hikers'], [/arusha/i, 'arusha-mount-meru'],
];

export function stagePhoto(name: string) {
  const destination = name.split(/\s+to\s+|\s+–\s+/i).at(-1) || name;
  return stagePhotos.find(([pattern]) => pattern.test(destination))?.[1];
}
