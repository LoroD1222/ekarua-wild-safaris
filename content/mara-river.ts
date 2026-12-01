import type { ItineraryCard } from './itineraries';

export const maraSlug = 'wildebeest-migration-mara-river-crossing';
export const maraCover = { src: '/figma/hero-98514f3043.webp', alt: 'Wildebeest gathered by the Mara River' };
export const maraSummary = 'Follow the herds to the Mara River in the northern Serengeti, with two full days for the crossings and a finale in Ngorongoro Crater.';
export const maraOverview = [
  'This safari follows the wildebeest north to the Mara River, where the herds plunge through crocodile-filled water. You\'ll spend two full days in the northern Serengeti for the best chance of seeing a crossing, with lions, leopards and cheetahs never far behind.',
  'The trip starts and ends in Arusha, passes through the central Serengeti on the way north, and finishes with a night on the Ngorongoro Crater rim and a game drive on the crater floor.',
];
export const maraIncluded = [
  'Accommodation for 6 nights', 'All meals as per itinerary', 'Free WiFi',
  '4×4 safari vehicle', 'Professional guide throughout', 'Park entry fees', 'Game drives in the northern Serengeti',
];
export const maraExcluded = [
  'International flights', 'Travel insurance', 'Tips and personal expenses', 'Alcoholic drinks', 'Personal items',
];

export function maraHeading(trip: ItineraryCard) {
  return `${trip.days}-Day ${trip.title}`;
}
