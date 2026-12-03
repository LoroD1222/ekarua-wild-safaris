import { tripDuration, type Itinerary } from './itineraries';
import { maraSlug } from './mara-river';

const gateways = /\b(?:Arusha|Moshi|Dar es Salaam|Nairobi|Longido|Zanzibar)\b/gi;

export function itineraryOverviewFacts(trip: Itinerary) {
  if (trip.slug === maraSlug) {
    return {
      duration: `${tripDuration(trip)} / ${trip.days - 1} nights`, type: 'Private safari',
      locationLabel: 'Start / end', locations: 'Arusha', bestTime: 'July to October',
      stay: 'Hotel, camps & lodge', dates: 'Your choice',
    };
  }

  const first = trip.stages[0];
  const last = trip.stages.at(-1);
  const start = first?.name.match(gateways)?.[0];
  const end = last?.name.match(gateways)?.at(-1) ?? last?.paragraphs.join(' ').match(gateways)?.at(-1);
  const endpoints = start && end ? [...new Set([start, end])].join(' → ') : undefined;
  const inclusions = trip.included.join(' ');
  const nights = inclusions.match(/accommodation for (\d+) nights?/i)?.[1];
  const climbing = trip.category === 'Kilimanjaro' || trip.category === 'Mount Meru';
  const stays = [...new Set(trip.stages.map(stage => stage.stay?.lodge).filter(Boolean))];

  let stay = 'Confirm with your planner';
  if (trip.days === 1) stay = 'Day trip';
  else if (stays.length === 1) stay = stays[0]!;
  else if (trip.slug === '6-days-marangu-route') stay = 'Mountain huts & Moshi stay';
  else if (climbing && /Moshi/.test(inclusions)) stay = 'Mountain camps & Moshi stay';
  else if (/hut/i.test(inclusions)) stay = 'Huts or tents';
  else if (/lodge/i.test(inclusions) && /resort/i.test(inclusions)) stay = 'Lodges & beach resort';
  else if (/\b(?:resort|beachfront)\b/i.test(inclusions)) stay = 'Beach resort';
  else if (/lodge/i.test(inclusions) && /camp/i.test(inclusions)) stay = 'Lodges & tented camps';
  else if (/lodge/i.test(inclusions)) stay = 'Lodges';
  else if (stays.length > 0 || /accommodation/i.test(inclusions)) stay = 'Accommodation included';

  return {
    duration: nights ? `${tripDuration(trip)} / ${nights} ${nights === '1' ? 'night' : 'nights'}` : tripDuration(trip),
    type: climbing ? `${trip.category} trek` : trip.category === 'Day trips' ? 'Day trip' : trip.category,
    locationLabel: endpoints ? 'Start / end' : 'Destinations',
    locations: endpoints || trip.destination.join(', ') || 'See trip details',
    bestTime: climbing ? 'Dry season' : 'Ask your planner',
    stay,
    dates: 'Check availability',
  };
}

const highlightRules = [
  [/rainforest/i, 'Rainforest trails', 'frame2-2859160762'],
  [/Shira Plateau/i, 'Shira Plateau', 'frame3-480016e647'],
  [/Lava Tower/i, 'Lava Tower', 'frame-a3c71739eb'],
  [/Barranco Wall/i, 'Barranco Wall', 'frame3-480016e647'],
  [/Uhuru Peak/i, 'Uhuru Peak', 'frame5-ca37b8ccea'],
  [/Marangu (?:Gate|Route)/i, 'Marangu route', 'frame2-559a4f8d0f'],
  [/Mara River/i, 'Mara River', 'frame-18209682a9'],
  [/\b[Nn]dutu\b.*\bcalving\b|\bcalving\b.*\b[Nn]dutu\b/i, 'Ndutu calving season', 'frame-a3c71739eb'],
  [/\bSerengeti\b/i, 'Serengeti', 'frame2-2859160762'],
  [/\bNgorongoro Crater\b/i, 'Ngorongoro Crater', 'frame3-480016e647'],
  [/\bTarangire\b/i, 'Tarangire', 'frame2-2859160762'],
  [/\bHadzabe?\b/i, 'Hadza community visit', 'frame2-559a4f8d0f'],
  [/\bMaasai\b/i, 'Maasai culture', 'frame2-559a4f8d0f'],
  [/\bStone Town\b/i, 'Stone Town', 'frame2-559a4f8d0f'],
  [/spice (?:farm|tour|plantation)/i, 'Spice tour', 'frame2-2859160762'],
  [/snorkel(?:ing|ling)?/i, 'Snorkeling', 'frame-18209682a9'],
  [/waterfalls?/i, 'Waterfalls', 'frame-18209682a9'],
  [/game drives?/i, 'Game drives', 'frame1-e4b618c306'],
] as const;

export function itineraryHighlights(trip: Itinerary) {
  const description = [trip.title, ...trip.overview, ...trip.stages.flatMap(stage => [stage.name, ...stage.paragraphs])].join(' ');
  const highlights = highlightRules.flatMap(([pattern, label, icon]) => pattern.test(description) ? [{ label, icon }] : []);
  const destinations = trip.destination
    .filter(place => !highlights.some(item => item.label.toLowerCase().includes(place.toLowerCase())))
    .map(label => ({ label, icon: 'frame2-559a4f8d0f' }));
  return [...highlights, ...destinations].slice(0, 5);
}
