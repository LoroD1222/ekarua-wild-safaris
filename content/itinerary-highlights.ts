import type { Itinerary } from './itineraries';

export const highlightIcons = {
  river: { title: 'Water', file: 'frame-18209682a9' },
  time: { title: 'Time', file: 'frame-a3c71739eb' },
  wildlife: { title: 'Wildlife', file: 'frame2-2859160762' },
  mountain: { title: 'Mountains', file: 'frame3-480016e647' },
  summit: { title: 'Summit', file: 'frame5-ca37b8ccea' },
  vehicle: { title: 'Safari vehicle', file: 'frame1-e4b618c306' },
  place: { title: 'Place or activity', file: 'frame2-559a4f8d0f' },
} as const;

export type ItineraryHighlight = { label: string; icon?: keyof typeof highlightIcons };

export const migrationHighlights: readonly ItineraryHighlight[] = [
  { label: 'Mara River crossings', icon: 'river' },
  { label: 'Two full days in the north', icon: 'time' },
  { label: 'Big Five & big cats', icon: 'wildlife' },
  { label: 'A night on the crater rim', icon: 'mountain' },
  { label: 'Ngorongoro game drive', icon: 'vehicle' },
];

const highlightRules = [
  [/rainforest/i, 'Rainforest trails', 'wildlife'],
  [/Shira Plateau/i, 'Shira Plateau', 'mountain'],
  [/Lava Tower/i, 'Lava Tower', 'time'],
  [/Barranco Wall/i, 'Barranco Wall', 'mountain'],
  [/Uhuru Peak/i, 'Uhuru Peak', 'summit'],
  [/Marangu (?:Gate|Route)/i, 'Marangu route', 'place'],
  [/Mara River/i, 'Mara River', 'river'],
  [/\bNdutu\b.*\bcalving\b|\bcalving\b.*\bNdutu\b/i, 'Ndutu calving season', 'time'],
  [/\bSerengeti\b/i, 'Serengeti', 'wildlife'],
  [/\bNgorongoro Crater\b/i, 'Ngorongoro Crater', 'mountain'],
  [/\bTarangire\b/i, 'Tarangire', 'wildlife'],
  [/\bHadzabe?\b/i, 'Hadza community visit', 'place'],
  [/\bMaasai\b/i, 'Maasai culture', 'place'],
  [/\bStone Town\b/i, 'Stone Town', 'place'],
  [/spice (?:farm|tour|plantation)/i, 'Spice tour', 'wildlife'],
  [/snorkel(?:ing|ling)?/i, 'Snorkeling', 'river'],
  [/waterfalls?/i, 'Waterfalls', 'river'],
  [/game drives?/i, 'Game drives', 'vehicle'],
] as const;

export function itineraryHighlights(trip: Itinerary, defaults?: readonly ItineraryHighlight[]): readonly ItineraryHighlight[] {
  const saved = trip.highlights?.filter(item => item.label?.trim());
  if (saved?.length) return saved.slice(0, 5);
  if (defaults) return defaults;

  const description = [trip.title, ...trip.overview, ...trip.stages.flatMap(stage => [stage.name, ...stage.paragraphs])].join(' ');
  const highlights: ItineraryHighlight[] = highlightRules.flatMap(([pattern, label, icon]) => pattern.test(description) ? [{ label, icon }] : []);
  const destinations: ItineraryHighlight[] = trip.destination
    .filter(place => !highlights.some(item => item.label.toLowerCase().includes(place.toLowerCase())))
    .map(label => ({ label, icon: 'place' }));
  return [...highlights, ...destinations].slice(0, 5);
}
