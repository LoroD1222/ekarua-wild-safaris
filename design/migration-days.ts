// Route and overnight stops: https://ekaruawildsafaris.com/great-migration-safari/7-days-wildbeest-migration-mara-river-crossing/
export type Meal = 'breakfast' | 'lunch' | 'dinner';

type Photograph = { src: string; alt: string; position?: string };
type Overnight = { lodge: string; area: string; photo: Photograph; caption: string };

export type MigrationDay = {
  number: number;
  title: string;
  place: string;
  meals: readonly Meal[];
  paragraphs: string[];
  photo: Photograph;
  stay?: Overnight;
  note?: string;
  mealNode: number;
};

const fullBoard: readonly Meal[] = ['breakfast', 'lunch', 'dinner'];
const northernCamp: Overnight = {
  lodge: 'Serengeti Safari Haven Migration Camp',
  area: 'Kogatende, Northern Serengeti',
  photo: { src: '/figma/photo4-d6d4354be9.webp', alt: 'Evening sun through the trees beside a safari tent', position: '50% 62%' },
  caption: 'Evening in camp',
};

export const migrationDays: MigrationDay[] = [
  {
    number: 1, title: 'Arrival in Arusha', place: 'Arusha', meals: ['dinner'], mealNode: 256,
    paragraphs: [
      'Your guide meets you at Kilimanjaro International Airport and drives you to your hotel in Arusha.',
      'In the evening, enjoy dinner and a briefing on the safari ahead.',
    ],
    note: "Share your flight times and we'll arrange the airport pickup.",
    photo: { src: '/figma/day-photo-30aa01f212.webp', alt: 'Dinner around the table on an Ekarua safari', position: '50% 58%' },
    stay: { lodge: 'Arusha Serena Hotel', area: 'Arusha', caption: 'The Arusha landscape', photo: { src: '/itinerary/arusha-mount-meru.webp', alt: 'Mount Meru rising above wooded hills in the evening light' } },
  },
  {
    number: 2, title: 'Arusha to Central Serengeti', place: 'Serengeti National Park', meals: fullBoard, mealNode: 305,
    paragraphs: [
      'Leave Arusha after breakfast and travel to the central Serengeti. Once inside the park, the journey to camp becomes your first game drive.',
      'Watch the open grassland for giraffes and elephants, then scan the shade for resting cats. Spend the night in the central plains before heading north.',
    ],
    photo: { src: '/itinerary/serengeti-giraffe.webp', alt: 'Giraffe stepping across the open Serengeti grassland', position: '50% 75%' },
    stay: { lodge: 'Serengeti Heritage Camp (Central)', area: 'Central Serengeti', caption: 'The central plains', photo: { src: '/itinerary/serengeti-herd-landscape.webp', alt: 'Zebras and wildebeest grazing among grasses and acacia trees' } },
  },
  {
    number: 3, title: 'Central to Northern Serengeti', place: 'Kogatende', meals: fullBoard, mealNode: 331,
    paragraphs: [
      'After breakfast, head north on a game drive toward Kogatende. Look for zebra and wildebeest along the way as your guide follows the herds toward the Mara River.',
      'Reach your northern camp in the afternoon. This is your base for the next three nights, with two full days to explore the river and surrounding plains.',
    ],
    photo: { src: '/itinerary/serengeti-herd-landscape.webp', alt: 'Wildebeest and zebra spread out across the Serengeti plains' }, stay: northernCamp,
  },
  {
    number: 4, title: 'Full day at the Mara River', place: 'Northern Serengeti', meals: fullBoard, mealNode: 357,
    paragraphs: [
      'A full day in the northern Serengeti, waiting by the Mara River as the herds gather on the banks.',
      'Your guide watches the approaches to the water. A herd may cross, turn back or wait for hours. Time on the bank lets you watch the animals decide before returning to camp.',
    ],
    photo: { src: '/figma/photo-05d389f384.webp', alt: 'Wildebeest wading across a river in a long line' }, stay: northernCamp,
  },
  {
    number: 5, title: 'Northern Serengeti exploration', place: 'Northern Serengeti', meals: fullBoard, mealNode: 401,
    paragraphs: [
      'Spend a second full day in the north. Your guide can revisit a crossing point if the herds gather or follow their movement across the grassland.',
      'Between river stops, look for lions, leopards and cheetahs in the surrounding country. Return to the migration camp for your final night in Kogatende.',
    ],
    photo: { src: '/figma/day-photo1-942d53b191.webp', alt: 'Lions resting in the grass beside an Ekarua safari vehicle', position: '50% 65%' }, stay: northernCamp,
  },
  {
    number: 6, title: 'Northern Serengeti to Ngorongoro', place: 'Ngorongoro Conservation Area', meals: fullBoard, mealNode: 427,
    paragraphs: [
      'Take a final morning game drive after breakfast, then leave the northern Serengeti for the Ngorongoro Conservation Area.',
      'By evening the open plains give way to the crater highlands. Stay on the rim tonight, ready for the descent to the crater floor in the morning.',
    ],
    photo: { src: '/figma/card-experience-category1-8a108cdf4c.webp', alt: 'A safari vehicle on the track across the sunlit plains' },
    stay: { lodge: 'Ngorongoro Safari Lodge', area: 'Ngorongoro crater rim', caption: 'The Ngorongoro landscape', photo: { src: '/figma/card-destination-ngorongoro-98ae6efefb.webp', alt: 'Grazing herds on the green crater floor below the highlands' } },
  },
  {
    number: 7, title: 'Ngorongoro Crater & departure', place: 'Ngorongoro → Arusha', meals: ['breakfast', 'lunch'], mealNode: 452,
    paragraphs: [
      'Descend from the rim for a half-day game drive on the Ngorongoro Crater floor. Look for elephants and lions in the grassland, flamingos by the water and, with luck, a black rhino.',
      'After lunch, leave the crater and drive back to Arusha for your onward flight.',
    ],
    photo: { src: '/itinerary/ngorongoro-elephant.webp', alt: 'An elephant and white egrets in green grass at Ngorongoro', position: '50% 70%' },
  },
];
