export type RouteStop = {
  name: string;
  days: readonly number[];
  targetDay?: number;
  dayLabel: string;
  coordinates: readonly [number, number];
};

export const itineraryStops = [
  { id: 'arusha', name: 'Arusha', days: [1, 7], dayLabel: 'Days 1 & 7', coordinates: [-3.3869, 36.683] },
  { id: 'seronera', name: 'Central Serengeti', days: [2], dayLabel: 'Day 2', coordinates: [-2.4447, 34.8225] },
  { id: 'kogatende', name: 'Northern Serengeti (Kogatende)', days: [3, 4, 5], targetDay: 4, dayLabel: 'Days 3–5', coordinates: [-1.758, 34.861] },
  { id: 'ngorongoro', name: 'Ngorongoro Crater', days: [6, 7], targetDay: 7, dayLabel: 'Days 6–7', coordinates: [-3.2028, 35.4788] },
] as const;

export const itinerarySelectionEvent = 'ekarua:itinerary-selection';
export type ItinerarySelection = { day: number; label?: string };
export const compactMapQuery = '(max-width: 760px)';

export function itineraryVisits(stops: readonly RouteStop[]) {
  return stops.flatMap((stop, stopIndex) => {
    const runs: number[][] = [];
    for (const day of [...new Set(stop.days)].sort((a, b) => a - b)) {
      const previous = runs.at(-1);
      if (previous && day === previous[previous.length - 1] + 1) previous.push(day);
      else runs.push([day]);
    }
    if (runs.length <= 1) return [{ ...stop, stopIndex, visitIndex: 0 }];
    return runs.map((days, visitIndex) => ({
      ...stop, stopIndex, visitIndex, days,
      targetDay: stop.targetDay && days.includes(stop.targetDay) ? stop.targetDay : undefined,
      dayLabel: days.length === 1 ? `Day ${days[0]}` : `Days ${days[0]}–${days.at(-1)}`,
    }));
  }).sort((a, b) => (a.days[0] ?? Infinity) - (b.days[0] ?? Infinity) || a.visitIndex - b.visitIndex || a.stopIndex - b.stopIndex);
}

export function revealItineraryDay(day: number, label?: string) {
  const destination = document.querySelector<HTMLDetailsElement>(`#trip-day-${day}`);
  if (destination) destination.open = true;
  selectItineraryStop(day, label);
}

export function selectItineraryStop(day: number, label?: string) {
  window.dispatchEvent(new CustomEvent<ItinerarySelection>(itinerarySelectionEvent, { detail: { day, label } }));
}

export function stopForDay({ day, label }: ItinerarySelection, stops: readonly RouteStop[] = itineraryStops) {
  const named = stops.findIndex(stop => stop.name === label && stop.days.includes(day));
  if (named >= 0) return named;
  // A return transfer can share the last day with its main destination.
  const matches = stops.map((stop, index) => stop.days.includes(day) ? index : -1).filter(index => index >= 0);
  return matches.at(-1) ?? null;
}
