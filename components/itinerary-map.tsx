'use client';

import 'leaflet/dist/leaflet.css';
import Image from 'next/image';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { Map as LeafletMap, Marker } from 'leaflet';
import { keepDialogFocus } from './dialog-keyboard';
import { itinerarySelectionEvent, itineraryStops, revealItineraryDay, stopForDay, type ItinerarySelection, type RouteStop } from './itinerary-route';

type Focus = { index: number | null; revision: number };
type MapProps = {
  focus: Focus;
  stops: readonly RouteStop[];
  path: 'loop' | 'open' | 'markers';
  onSelect: (index: number) => void;
  onNavigate: (day: number) => void;
  expanded?: boolean;
};

function focusMap(instance: LeafletMap, markers: Marker[], focus: Focus, stops: readonly RouteStop[]) {
  instance.stop();
  markers.forEach((marker, index) => {
    marker.getElement()?.classList.toggle('is-selected', index === focus.index);
    marker.getElement()?.setAttribute('aria-pressed', String(index === focus.index));
  });
  if (focus.index === null) {
    instance.closePopup();
    instance.fitBounds(stops.map(stop => [...stop.coordinates] as [number, number]), { padding: [28, 36], maxZoom: 8, animate: false });
  } else {
    const stop = stops[focus.index];
    instance.setView([...stop.coordinates], 8, { animate: false });
    const marker = markers[focus.index];
    marker?.openPopup();
    const popup = marker?.getPopup()?.getElement();
    if (popup) {
      const frame = instance.getContainer().getBoundingClientRect();
      const bounds = popup.getBoundingClientRect();
      const dx = Math.max(0, bounds.right - frame.right + 10) + Math.min(0, bounds.left - frame.left - 10);
      const dy = Math.max(0, bounds.bottom - frame.bottom + 48) + Math.min(0, bounds.top - frame.top - 58);
      // Position the popup in one step so its day links stay under the pointer.
      if (dx || dy) {
        const scale = frame.width / instance.getSize().x || 1;
        instance.panBy([dx / scale, dy / scale], { animate: false });
      }
    }
  }
}

function MapCanvas({ focus, stops, path, onSelect, onNavigate, expanded = false }: MapProps) {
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

        const coordinates = stops.map(stop => [...stop.coordinates] as [number, number]);
        if (path !== 'markers') L.polyline(path === 'loop' ? [...coordinates, coordinates[0]] : coordinates, { color: '#fe8e01', weight: 3, dashArray: '6 7', lineCap: 'round' }).addTo(map);
        markers.current = stops.map((stop, index) => {
          const pin = document.createElement('span');
          pin.className = 'route-map-pin';
          pin.textContent = String(index + 1);
          const marker = L.marker([...stop.coordinates], {
            icon: L.divIcon({ html: pin, className: `route-map-marker${index === 0 ? ' is-start' : ''}`, iconSize: [32, 32], iconAnchor: [16, 16] }),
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
          days.textContent = stop.dayLabel;
          const links = document.createElement('div');
          links.className = 'route-map-days';
          stop.days.forEach(day => {
            const link = document.createElement('a');
            link.href = `#trip-day-${day}`;
            link.textContent = `View day ${day}`;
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
          popup.append(close, title, days, links);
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
        focusMap(map, markers.current, current.current.focus, stops);
        recordView();
        resize = new ResizeObserver(() => map.invalidateSize({ pan: false }));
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
  }, [attempt, expanded, stops, path]);

  useEffect(() => {
    if (instance.current) focusMap(instance.current, markers.current, focus, stops);
  }, [focus, stops]);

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

export function ItineraryMap({ stops = itineraryStops, path = 'loop', caption = 'Arusha · Serengeti · Ngorongoro · Arusha' }: {
  stops?: readonly RouteStop[]; path?: MapProps['path']; caption?: string;
} = {}) {
  const [focus, setFocus] = useState<Focus>({ index: null, revision: 0 });
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const navigationTarget = useRef<number | null>(null);
  const headingId = useId();
  const select = useCallback((index: number | null) => setFocus(previous => ({ index, revision: previous.revision + 1 })), []);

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
      <MapCanvas stops={stops} path={path} focus={focus} onSelect={select} onNavigate={navigate} />
      <div className="route-map-toolbar">
        <button ref={opener} className="route-map-expand" type="button" aria-haspopup="dialog" onClick={() => { navigationTarget.current = null; setExpanded(true); dialog.current?.showModal(); }}>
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
      <div className="route-map-dialog-header">
        <div><h2 id={headingId}>Your safari route</h2><p>{caption}</p></div>
        <button type="button" className="route-map-close" onClick={() => dialog.current?.close()}>Close map <span aria-hidden="true">×</span></button>
      </div>
      <div className="route-map-expanded">
        {expanded && <MapCanvas stops={stops} path={path} focus={focus} onSelect={select} onNavigate={navigate} expanded />}
        <div className="route-map-toolbar"><button type="button" className="route-map-fit" onClick={() => select(null)}>Fit route</button></div>
      </div>
      <p className="route-map-caption">Select a numbered stop to explore its days. Route positions are approximate.</p>
    </dialog>
  </>;
}
