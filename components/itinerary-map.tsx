'use client';

import type { ReactNode } from 'react';

import 'leaflet/dist/leaflet.css';
import Image from 'next/image';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { Map as LeafletMap, Marker } from 'leaflet';
import { keepDialogFocus } from './dialog-keyboard';
import { itinerarySelectionEvent, itineraryStops, itineraryVisits, revealItineraryDay, stopForDay, type ItinerarySelection, type RouteStop } from './itinerary-route';

type Focus = { index: number | null; fitRevision: number };
const initialFocus: Focus = { index: null, fitRevision: 0 };
type DayDescriptions = readonly (readonly string[])[];
type MapProps = {
  focus: Focus;
  stops: readonly RouteStop[];
  route?: readonly RouteStop[];
  path: 'loop' | 'open' | 'markers';
  onSelect: (index: number) => void;
  expanded?: boolean;
};

function fitRoute(instance: LeafletMap, route: readonly RouteStop[], expanded: boolean) {
  instance.stop();
  instance.fitBounds(route.map(stop => [...stop.coordinates] as [number, number]), {
    paddingTopLeft: expanded ? [42, 52] : [28, 62],
    paddingBottomRight: expanded ? [42, 42] : [28, 36],
    maxZoom: 8, animate: false,
  });
}

function highlightMarker(markers: Marker[], selected: number | null) {
  markers.forEach((marker, index) => {
    const active = index === selected;
    marker.getElement()?.classList.toggle('is-selected', active);
    marker.getElement()?.setAttribute('aria-pressed', String(active));
    marker.setZIndexOffset(active ? 500 : 0);
  });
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

const markerSize = 32;
const separation = markerSize + 2;
const placementSteps = [0, separation, -separation, 2 * separation, -2 * separation];
const placementOptions = placementSteps.flatMap(x => placementSteps.map(y => ({ x, y })))
  .sort((first, second) => Math.hypot(first.x, first.y) - Math.hypot(second.x, second.y));

function placeMarkers(map: LeafletMap, markers: Marker[], offsets: [number, number][] | undefined) {
  const size = map.getSize();
  const radius = markerSize / 2;
  const placed: { x: number; y: number }[] = [];
  markers.forEach((marker, index) => {
    const element = marker.getElement();
    if (!element) return;

    const anchor = map.latLngToContainerPoint(marker.getLatLng());
    const [x, y] = offsets?.[index] ?? [0, 0];
    const visible = anchor.x >= 0 && anchor.x <= size.x && anchor.y >= 0 && anchor.y <= size.y;
    const option = visible ? placementOptions.find(adjustment => {
      const left = anchor.x + x + adjustment.x;
      const top = anchor.y + y + adjustment.y;
      return left >= radius && left <= size.x - radius && top >= radius && top <= size.y - radius
        && placed.every(point => Math.abs(point.x - left) >= separation || Math.abs(point.y - top) >= separation);
    }) : undefined;
    const horizontal = x + (option?.x ?? 0);
    const vertical = y + (option?.y ?? 0);
    if (visible) placed.push({ x: anchor.x + horizontal, y: anchor.y + vertical });

    element.style.marginLeft = `${horizontal - radius}px`;
    element.style.marginTop = `${vertical - radius}px`;
  });
}

function MapCanvas({ focus, stops, route = stops, path, onSelect, expanded = false }: MapProps) {
  const canvas = useRef<HTMLDivElement>(null);
  const instance = useRef<LeafletMap | null>(null);
  const markers = useRef<Marker[]>([]);
  const restoreFit = useRef<(() => void) | null>(null);
  const current = useRef({ focus, onSelect });
  const appliedFit = useRef(focus.fitRevision);
  const [phase, setPhase] = useState<'loading' | 'ready' | 'error'>('loading');
  const [tilesFailed, setTilesFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const helpId = useId();

  useEffect(() => { current.current = { focus, onSelect }; }, [focus, onSelect]);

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
            icon: L.divIcon({ html: pin, className: 'route-map-marker', iconSize: [markerSize, markerSize], iconAnchor: [markerSize / 2 - x, markerSize / 2 - y] }),
            keyboard: true, riseOnHover: true,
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
          marker.on('click', () => current.current.onSelect(index));
          return marker;
        });
        const recordView = () => {
          element.dataset.zoom = String(map.getZoom());
          const center = map.getCenter();
          element.dataset.center = `${center.lat.toFixed(4)},${center.lng.toFixed(4)}`;
        };
        const updateMarkers = () => placeMarkers(map, markers.current, offsets);
        let routeIsFitted = true;
        const resetRoute = () => {
          fitRoute(map, route, expanded);
          updateMarkers();
          routeIsFitted = true;
        };
        restoreFit.current = resetRoute;
        map.on('zoomend', updateMarkers);
        map.on('moveend', () => {
          routeIsFitted = false;
          recordView();
        });
        resetRoute();
        appliedFit.current = current.current.focus.fitRevision;
        highlightMarker(markers.current, current.current.focus.index);
        recordView();
        let size = map.getSize();
        resize = new ResizeObserver(() => {
          // A selected stop may resize the sticky sidebar. Refit the route only
          // while the visitor is using the fitted view.
          const wasFitted = routeIsFitted;
          map.invalidateSize();
          const nextSize = map.getSize();
          if (wasFitted && !size.equals(nextSize)) resetRoute();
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
      restoreFit.current = null;
      markers.current = [];
    };
  }, [attempt, expanded, stops, route, path]);

  useEffect(() => {
    const map = instance.current;
    if (!map) return;
    if (appliedFit.current !== focus.fitRevision) {
      restoreFit.current?.();
      appliedFit.current = focus.fitRevision;
    }
    highlightMarker(markers.current, focus.index);
  }, [focus]);

  return <>
    <div ref={canvas} className="route-map-canvas" role="region" aria-label={expanded ? 'Expanded safari route map' : 'Interactive safari route map'}
      aria-describedby={helpId} data-ready={phase === 'ready'} />
    <p id={helpId} className="sr-only">Drag to pan. Use the plus and minus controls to zoom, or focus the map and use arrow keys and plus or minus. Select a numbered stop to show its itinerary days {expanded ? 'in the destination panel' : 'below the map'}. The route is an approximate overview.</p>
    {phase !== 'ready' && <div className="route-map-state" role="status">
      <p>{phase === 'error' ? 'The map could not load.' : 'Loading your safari route…'}</p>
      {phase === 'error' && <button type="button" onClick={() => { setPhase('loading'); setAttempt(previous => previous + 1); }}>Retry map</button>}
    </div>}
    {tilesFailed && phase === 'ready' && <p className="route-map-notice" role="status">Map background unavailable. You can still explore the route stops.</p>}
  </>;
}

export function ItineraryMap({ title, dayDescriptions, children, stops = itineraryStops, path = 'loop' }: {
  title: string; dayDescriptions: DayDescriptions; children: ReactNode; stops?: readonly RouteStop[]; path?: MapProps['path'];
}) {
  const [focus, setFocus] = useState(initialFocus);
  const [expandedFocus, setExpandedFocus] = useState(initialFocus);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const details = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const fitButton = useRef<HTMLButtonElement>(null);
  const stopList = useRef<HTMLOListElement>(null);
  const destinationCard = useRef<HTMLElement>(null);
  const navigationTarget = useRef<number | null>(null);
  const headingId = useId();
  const visits = useMemo(() => itineraryVisits(stops), [stops]);
  const activeStop = focus.index === null ? undefined : stops[focus.index];
  const activeVisit = expandedFocus.index === null ? undefined : visits[expandedFocus.index];
  const select = useCallback((index: number | null) => setFocus(previous => ({ ...previous, index })), []);
  useEffect(() => {
    if (activeStop && details.current) details.current.scrollTop = 0;
  }, [activeStop]);
  const selectExpanded = useCallback((index: number) => {
    setExpandedFocus(previous => ({ ...previous, index }));
    select(visits[index].stopIndex);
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
      <MapCanvas stops={stops} path={path} focus={focus} onSelect={select} />
      <div className="route-map-toolbar">
        <button ref={opener} className="route-map-expand" type="button" aria-haspopup="dialog" onClick={() => {
          navigationTarget.current = null;
          setExpandedFocus(initialFocus);
          setExpanded(true);
          if (dialog.current) {
            dialog.current.showModal();
            dialog.current.scrollTop = 0;
          }
        }}>
          <Image src="/figma/frame-8d14d48857.svg" width={14} height={14} alt="" unoptimized />
          Expand map
        </button>
        <button ref={fitButton} className="route-map-fit" type="button" onClick={() => setFocus(previous => ({ index: null, fitRevision: previous.fitRevision + 1 }))}>Fit route</button>
      </div>
    </div>
    <p className="sr-only" aria-live="polite">{activeStop && `${activeStop.name}, ${activeStop.dayLabel}. Day links below the map.`}</p>
    <div className="trip-route-details" ref={details}>
      <div className="trip-route-content">
        {activeStop && <section className="route-map-selection" aria-label="Selected route stop">
          <div className="route-map-selection-heading">
            <div><h3>{activeStop.name}</h3><p>{activeStop.dayLabel}</p></div>
            <button type="button" aria-label="Close stop" onClick={() => {
              fitButton.current?.focus({ preventScroll: true });
              select(null);
            }}><span aria-hidden="true">×</span></button>
          </div>
          <div className="route-map-days">
            {activeStop.days.map(day => <a key={day} className="route-map-day-link" href={`#trip-day-${day}`} aria-label={`View day ${day}`}
              onClick={() => revealItineraryDay(day, activeStop.name)}>Day {day}</a>)}
          </div>
        </section>}
        {children}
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
          {expanded && <MapCanvas stops={visits} route={stops} path={path} focus={expandedFocus} onSelect={selectExpanded} expanded />}
          <div className="route-map-toolbar"><button type="button" className="route-map-fit" onClick={() => setExpandedFocus(previous => ({ index: null, fitRevision: previous.fitRevision + 1 }))}>Fit route</button></div>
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
                  <a className="route-map-day-link" href={`#trip-day-${day}`} onClick={() => { revealItineraryDay(day, activeVisit.name); navigate(day); }}>View itinerary day {day}</a>
                </div>
              ))}
            </> : <p>Select a stop to see its itinerary details.</p>}
          </section>
        </aside>
      </div>
    </dialog>
  </>;
}
