'use client';

import 'leaflet/dist/leaflet.css';
import Image from 'next/image';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { Map as LeafletMap, Marker } from 'leaflet';
import { keepDialogFocus } from './dialog-keyboard';
import { compactMapQuery, itinerarySelectionEvent, itineraryStops, itineraryVisits, revealItineraryDay, stopForDay, type ItinerarySelection, type RouteStop } from './itinerary-route';

type Focus = { index: number | null; revision: number };
type DayDescriptions = readonly (readonly string[])[];
type MapProps = {
  focus: Focus;
  stops: readonly RouteStop[];
  route?: readonly RouteStop[];
  path: 'loop' | 'open' | 'markers';
  dayDescriptions: DayDescriptions;
  onSelect: (index: number) => void;
  onNavigate: (day: number) => void;
  expanded?: boolean;
};

function focusMap(instance: LeafletMap, markers: Marker[], focus: Focus, stops: readonly RouteStop[], route: readonly RouteStop[], expanded: boolean) {
  instance.stop();
  markers.forEach((marker, index) => {
    marker.getElement()?.classList.toggle('is-selected', index === focus.index);
    marker.getElement()?.setAttribute('aria-pressed', String(index === focus.index));
    marker.setZIndexOffset(index === focus.index ? 500 : 0);
  });
  if (focus.index === null || !Number.isFinite(instance.getZoom())) {
    instance.closePopup();
    instance.fitBounds(route.map(stop => [...stop.coordinates] as [number, number]), {
      padding: expanded ? [42, 42] : [28, 36], maxZoom: 8, animate: false,
    });
  }
  if (focus.index === null) return;

  const stop = stops[focus.index];
  const compact = !expanded && window.matchMedia(compactMapQuery).matches;
  if (!compact) instance.setView([...stop.coordinates], 8, { animate: false });
  const marker = markers[focus.index];
  marker?.openPopup();
  const popup = marker?.getPopup()?.getElement();
  if (!popup) return;

  const frame = instance.getContainer().getBoundingClientRect();
  popup.classList.remove('route-map-popup-below');
  let bounds = popup.getBoundingClientRect();
  // Try the space below the pin before panning the mobile route out of view.
  if (compact && bounds.top < frame.top + 58) {
    popup.classList.add('route-map-popup-below');
    const below = popup.getBoundingClientRect();
    if (below.top >= frame.top + 58 && below.bottom <= frame.bottom - 48) bounds = below;
    else popup.classList.remove('route-map-popup-below');
  }
  const dx = Math.max(0, bounds.right - frame.right + 10) + Math.min(0, bounds.left - frame.left - 10);
  const dy = Math.max(0, bounds.bottom - frame.bottom + 48) + Math.min(0, bounds.top - frame.top - 58);
  // Position the popup in one step so its day links stay under the pointer.
  if (dx || dy) {
    const scale = frame.width / instance.getSize().x || 1;
    instance.panBy([dx / scale, dy / scale], { animate: false });
  }
}

function markerOffsets(stops: readonly RouteStop[]) {
  const groups = new Map<string, number[]>();
  stops.forEach((stop, index) => {
    const key = stop.coordinates.join(',');
    const group = groups.get(key);
    if (group) group.push(index);
    else groups.set(key, [index]);
  });
  const offsets: [number, number][] = [];
  // Separate overlapping pins on screen while keeping their geographic positions.
  for (const group of groups.values()) {
    const columns = Math.min(group.length, 3);
    const rows = Math.ceil(group.length / columns);
    group.forEach((index, position) => {
      const row = Math.floor(position / columns);
      const count = Math.min(columns, group.length - row * columns);
      offsets[index] = [(position % columns - (count - 1) / 2) * 38, (row - (rows - 1) / 2) * 38];
    });
  }
  return offsets;
}

function stopExcerpt(stop: RouteStop, dayDescriptions: DayDescriptions) {
  const paragraphs = dayDescriptions[(stop.targetDay ?? stop.days[0]) - 1] ?? [];
  const sentences = paragraphs.join(' ').trim().split(/(?<=[.!?])\s+/);
  const name = stop.name.toLowerCase().split(' (')[0];
  const sentence = sentences.find(text => text.toLowerCase().includes(name)) ?? sentences[0];
  return sentence.length <= 128 ? sentence : `${sentence.slice(0, 128).replace(/\s+\S*$/, '')}…`;
}

function MapCanvas({ focus, stops, route = stops, path, dayDescriptions, onSelect, onNavigate, expanded = false }: MapProps) {
  const canvas = useRef<HTMLDivElement>(null);
  const instance = useRef<LeafletMap | null>(null);
  const markers = useRef<Marker[]>([]);
  const current = useRef({ focus, onSelect, onNavigate });
  const [phase, setPhase] = useState<'loading' | 'ready' | 'error'>('loading');
  const [tilesFailed, setTilesFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const helpId = useId();

  useEffect(() => { current.current = { focus, onSelect, onNavigate }; }, [focus, onSelect, onNavigate]);

  useEffect(() => {
    const target = canvas.current;
    if (!target) return;
    const element: HTMLDivElement = target;
    let disposed = false;
    let resize: ResizeObserver | undefined;
    let observer: IntersectionObserver | undefined;
    let started = false;

    async function initialize() {
      if (started || disposed) return;
      started = true;
      try {
        const L = await import('leaflet');
        if (disposed) return;
        const map = L.map(element, {
          zoomControl: false, scrollWheelZoom: false, dragging: true, touchZoom: true,
          keyboard: true, fadeAnimation: false,
          zoomAnimation: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        });
        instance.current = map;
        map.attributionControl.setPrefix(false);
        const zoom = new L.Control({ position: 'bottomleft' });
        zoom.onAdd = () => {
          const controls = L.DomUtil.create('div', 'leaflet-control-zoom leaflet-bar');
          L.DomEvent.disableClickPropagation(controls);
          L.DomEvent.disableScrollPropagation(controls);
          for (const [label, symbol, step] of [['Zoom in', '+', 1], ['Zoom out', '−', -1]] as const) {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = symbol;
            button.title = label;
            button.setAttribute('aria-label', label);
            button.addEventListener('click', () => map.setZoom(map.getZoom() + step, { animate: false }));
            const update = () => { button.disabled = step > 0 ? map.getZoom() >= map.getMaxZoom() : map.getZoom() <= map.getMinZoom(); };
            map.on('zoomend zoomlevelschange', update);
            controls.append(button);
          }
          return controls;
        };
        zoom.addTo(map);
        const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 17, minZoom: 4,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>',
        }).addTo(map);
        tiles.on('tileerror', () => { if (!disposed) setTilesFailed(true); });

        const coordinates = route.map(stop => [...stop.coordinates] as [number, number]);
        const accent = getComputedStyle(element).getPropertyValue('--orange').trim();
        if (path !== 'markers') L.polyline(path === 'loop' ? [...coordinates, coordinates[0]] : coordinates, {
          color: accent, weight: expanded ? 5 : 4, dashArray: '9 10', lineCap: 'round', interactive: false,
        }).addTo(map);
        const offsets = expanded ? markerOffsets(stops) : undefined;
        markers.current = stops.map((stop, index) => {
          const pin = document.createElement('span');
          pin.className = 'route-map-pin';
          pin.textContent = String(index + 1);
          const [x, y] = offsets?.[index] ?? [0, 0];
          const marker = L.marker([...stop.coordinates], {
            icon: L.divIcon({ html: pin, className: 'route-map-marker', iconSize: [32, 32], iconAnchor: [16 - x, 16 - y], popupAnchor: [x, y], tooltipAnchor: [x, y] }),
            keyboard: true, title: `${index + 1}. ${stop.name}, ${stop.dayLabel}`, riseOnHover: true,
          });
          marker.on('add', () => {
            const element = marker.getElement();
            element?.setAttribute('aria-label', `${index + 1}. ${stop.name}, ${stop.dayLabel}`);
            element?.addEventListener('keydown', event => {
              if (event.key === ' ' || event.key === 'Enter') {
                event.preventDefault();
                event.stopPropagation();
                marker.fire('click');
              }
            });
          });
          marker.addTo(map);
          marker.bindTooltip(stop.name, { direction: 'top', offset: [0, -16] });
          const popup = document.createElement('div');
          popup.className = 'route-map-stop';
          const title = document.createElement('strong');
          title.textContent = stop.name;
          const days = document.createElement('p');
          days.className = 'route-map-stop-day';
          days.textContent = stop.dayLabel;
          const links = document.createElement('div');
          links.className = 'route-map-days';
          stop.days.forEach(day => {
            const link = document.createElement('a');
            link.href = `#trip-day-${day}`;
            link.textContent = `Day ${day}`;
            link.setAttribute('aria-label', `View day ${day}`);
            link.addEventListener('click', () => {
              revealItineraryDay(day, stop.name);
              current.current.onNavigate(day);
            });
            links.append(link);
          });
          const close = document.createElement('button');
          close.type = 'button';
          close.className = 'route-map-stop-close';
          close.textContent = '×';
          close.setAttribute('aria-label', 'Close stop');
          close.addEventListener('click', () => map.closePopup());
          popup.append(close, title, days);
          const excerpt = stopExcerpt(stop, dayDescriptions);
          if (excerpt) {
            const description = document.createElement('p');
            description.className = 'route-map-stop-excerpt';
            description.textContent = excerpt;
            popup.append(description);
          }
          popup.append(links);
          marker.bindPopup(popup, { maxWidth: Math.max(160, Math.min(220, element.clientWidth - 60)), minWidth: 160,
            autoPan: false, closeButton: false, offset: [0, -12] });
          marker.on('click', () => current.current.onSelect(index));
          return marker;
        });
        const recordView = () => {
          element.dataset.zoom = String(map.getZoom());
          const center = map.getCenter();
          element.dataset.center = `${center.lat.toFixed(4)},${center.lng.toFixed(4)}`;
        };
        map.on('moveend zoomend', recordView);
        focusMap(map, markers.current, current.current.focus, stops, route, expanded);
        recordView();
        let size = map.getSize();
        resize = new ResizeObserver(() => {
          map.invalidateSize({ pan: false });
          const nextSize = map.getSize();
          if (expanded && !size.equals(nextSize)) focusMap(map, markers.current, current.current.focus, stops, route, expanded);
          size = nextSize;
        });
        resize.observe(element);
        setPhase('ready');
      } catch {
        if (!disposed) setPhase('error');
      }
    }

    if (expanded) void initialize();
    else {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) { observer?.disconnect(); void initialize(); }
      }, { rootMargin: '200px' });
      observer.observe(element);
    }
    return () => {
      disposed = true;
      observer?.disconnect();
      resize?.disconnect();
      instance.current?.remove();
      instance.current = null;
      markers.current = [];
    };
  }, [attempt, expanded, stops, route, path, dayDescriptions]);

  useEffect(() => {
    if (instance.current) focusMap(instance.current, markers.current, focus, stops, route, expanded);
  }, [focus, stops, route, expanded]);

  return <>
    <div ref={canvas} className="route-map-canvas" role="region" aria-label={expanded ? 'Expanded safari route map' : 'Interactive safari route map'}
      aria-describedby={helpId} data-ready={phase === 'ready'} />
    <p id={helpId} className="sr-only">Drag to pan. Use the plus and minus controls to zoom, or focus the map and use arrow keys and plus or minus. Select a numbered stop to view its itinerary days. The route is an approximate overview.</p>
    {phase !== 'ready' && <div className="route-map-state" role="status">
      <p>{phase === 'error' ? 'The map could not load.' : 'Loading your safari route…'}</p>
      {phase === 'error' && <button type="button" onClick={() => { setPhase('loading'); setAttempt(previous => previous + 1); }}>Retry map</button>}
    </div>}
    {tilesFailed && phase === 'ready' && <p className="route-map-notice" role="status">Map background unavailable. You can still explore the route stops.</p>}
  </>;
}

export function ItineraryMap({ title, dayDescriptions, stops = itineraryStops, path = 'loop' }: {
  title: string; dayDescriptions: DayDescriptions; stops?: readonly RouteStop[]; path?: MapProps['path'];
}) {
  const [focus, setFocus] = useState<Focus>({ index: null, revision: 0 });
  const [expandedFocus, setExpandedFocus] = useState<Focus>({ index: null, revision: 0 });
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const stopList = useRef<HTMLOListElement>(null);
  const destinationCard = useRef<HTMLElement>(null);
  const navigationTarget = useRef<number | null>(null);
  const headingId = useId();
  const visits = useMemo(() => itineraryVisits(stops), [stops]);
  const activeVisit = expandedFocus.index === null ? undefined : visits[expandedFocus.index];
  const select = useCallback((index: number | null) => setFocus(previous => ({ index, revision: previous.revision + 1 })), []);
  const selectExpanded = useCallback((index: number | null) => {
    setExpandedFocus(previous => ({ index, revision: previous.revision + 1 }));
    if (index !== null) select(visits[index].stopIndex);
  }, [select, visits]);

  useEffect(() => {
    if (destinationCard.current) destinationCard.current.scrollTop = 0;
    const list = stopList.current;
    const index = expandedFocus.index;
    if (!expanded || !list || index === null) return;
    const row = list.children[index] as HTMLElement | undefined;
    if (!row) return;
    const bottom = row.offsetTop + row.offsetHeight;
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop;
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  }, [expanded, expandedFocus.index]);

  useEffect(() => {
    const onSelection = (event: Event) => select(stopForDay((event as CustomEvent<ItinerarySelection>).detail, stops));
    const onDayToggle = (event: Event) => {
      const day = event.target;
      if (day instanceof HTMLDetailsElement && day.matches('details.trip-day') && day.open && day.contains(document.activeElement)) {
        select(stopForDay({ day: Number(day.id.replace('trip-day-', '')) }, stops));
      }
    };
    window.addEventListener(itinerarySelectionEvent, onSelection);
    document.addEventListener('toggle', onDayToggle, true);
    return () => {
      window.removeEventListener(itinerarySelectionEvent, onSelection);
      document.removeEventListener('toggle', onDayToggle, true);
    };
  }, [select, stops]);

  function navigate(day: number) {
    if (!dialog.current?.open) return;
    navigationTarget.current = day;
    dialog.current.close();
  }

  return <>
    <div className="route-map" data-node-id="144:150" data-name="Map (interactive in build)">
      <MapCanvas stops={stops} path={path} dayDescriptions={dayDescriptions} focus={focus} onSelect={select} onNavigate={navigate} />
      <div className="route-map-toolbar">
        <button ref={opener} className="route-map-expand" type="button" aria-haspopup="dialog" onClick={() => {
          navigationTarget.current = null;
          selectExpanded(null);
          setExpanded(true);
          if (dialog.current) {
            dialog.current.showModal();
            dialog.current.scrollTop = 0;
          }
        }}>
          <Image src="/figma/frame-8d14d48857.svg" width={14} height={14} alt="" unoptimized />
          Expand map
        </button>
        <button className="route-map-fit" type="button" onClick={() => select(null)}>Fit route</button>
      </div>
    </div>
    <dialog ref={dialog} className="route-map-dialog" aria-labelledby={headingId} onKeyDown={keepDialogFocus} onKeyDownCapture={event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        dialog.current?.close();
      }
    }} onClose={() => {
      setExpanded(false);
      if (navigationTarget.current !== null) {
        document.querySelector<HTMLElement>(`#trip-day-${navigationTarget.current} > summary`)?.focus({ preventScroll: true });
        navigationTarget.current = null;
      } else opener.current?.focus({ preventScroll: true });
    }}>
      <header className="route-map-dialog-header">
        <div><p className="route-map-dialog-label">Itinerary map</p><h2 id={headingId}>{title}</h2></div>
        <button type="button" className="route-map-close" onClick={() => dialog.current?.close()}>Close map <span aria-hidden="true">×</span></button>
      </header>
      <div className="route-map-dialog-body">
        <div className="route-map-expanded">
          {expanded && <MapCanvas stops={visits} route={stops} path={path} dayDescriptions={dayDescriptions}
            focus={expandedFocus} onSelect={selectExpanded} onNavigate={navigate} expanded />}
          <div className="route-map-toolbar"><button type="button" className="route-map-fit" onClick={() => selectExpanded(null)}>Fit route</button></div>
        </div>
        <aside className="route-map-sidebar" aria-label="Itinerary stops and details">
          <h3>Route stops</h3>
          <ol ref={stopList} className="route-map-stop-list">
            {visits.map((visit, index) => (
              <li key={`${visit.stopIndex}-${visit.visitIndex}`}>
                <button type="button" className="route-map-stop-row" aria-pressed={index === expandedFocus.index}
                  onClick={() => selectExpanded(index)}>
                  <span className="route-map-row-number">{index + 1}</span>
                  <span className="route-map-row-label"><strong>{visit.name}</strong><span>{visit.dayLabel}</span></span>
                </button>
              </li>
            ))}
          </ol>
          <section ref={destinationCard} className="route-map-destination" aria-label="Selected destination" tabIndex={activeVisit ? 0 : undefined}>
            {activeVisit ? <>
              <p className="route-map-destination-day">{activeVisit.dayLabel}</p>
              <h3>{activeVisit.name}</h3>
              {activeVisit.days.map(day => (
                <div className="route-map-destination-description" key={day}>
                  {activeVisit.days.length > 1 && <h4>Day {day}</h4>}
                  {dayDescriptions[day - 1]?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  <a href={`#trip-day-${day}`} onClick={() => { revealItineraryDay(day, activeVisit.name); navigate(day); }}>View itinerary day {day}</a>
                </div>
              ))}
            </> : <p>Select a stop to see its itinerary details.</p>}
          </section>
        </aside>
      </div>
    </dialog>
  </>;
}
