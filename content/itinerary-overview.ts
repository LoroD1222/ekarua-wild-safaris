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
