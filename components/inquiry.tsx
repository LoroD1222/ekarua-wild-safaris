'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { email } from '../app/site';
import { keepDialogFocus } from './dialog-keyboard';

const itineraryInquiryEvent = 'ekarua:itinerary-inquiry';
type ItineraryInquiry = { itinerary: string; trigger: HTMLElement };

export function InquiryLink({ children, className, trip, itinerary, dataName, local }: {
  children: ReactNode; className?: string; trip?: string; itinerary?: string; dataName?: string; local?: boolean;
}) {
  const params = new URLSearchParams();
  if (itinerary) params.set('itinerary', itinerary);
  else if (trip) params.set('trip', trip);
  const href = itinerary ? `?${params}#inquiry` : trip ? `/?${params}#inquiry` : local ? '#inquiry' : '/#inquiry';
  return <a className={className} data-name={dataName} href={href} onClick={itinerary ? event => {
    if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    window.dispatchEvent(new CustomEvent<ItineraryInquiry>(itineraryInquiryEvent, {
      detail: { itinerary, trigger: event.currentTarget },
    }));
  } : undefined}>{children}</a>;
}

export function InquiryDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const sending = useRef(false);
  const lastRequest = useRef<{ signature: string; key: string } | null>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);
  const [trip, setTrip] = useState('');
  const [itinerary, setItinerary] = useState('');

  useEffect(() => {
    function open(selected: string, messageTrip: string, trigger: Element | null) {
      const panel = dialog.current;
      if (!panel || panel.open) return;
      setItinerary(selected);
      setTrip(selected || messageTrip);
      previousFocus.current = trigger instanceof HTMLElement ? trigger : null;
      setStatus('');
      panel.showModal();
    }

    function sync() {
      const panel = dialog.current;
      if (!panel) return;
      if (window.location.hash === '#inquiry' && !panel.open) {
        const params = new URLSearchParams(window.location.search);
        const selected = params.get('itinerary')?.trim().slice(0, 300) ?? '';
        open(selected, params.get('trip') || '', document.activeElement);
      } else if (window.location.hash !== '#inquiry' && panel.open) {
        panel.close();
      }
    }

    function openFromItinerary(event: Event) {
      const { itinerary, trigger } = (event as CustomEvent<ItineraryInquiry>).detail;
      open(itinerary.trim().slice(0, 300), '', trigger);
    }

    window.addEventListener('hashchange', sync);
    window.addEventListener(itineraryInquiryEvent, openFromItinerary);
    sync();
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener(itineraryInquiryEvent, openFromItinerary);
    };
  }, []);

  function close() {
    if (window.location.hash === '#inquiry') {
      const url = new URL(window.location.href);
      url.searchParams.delete('trip');
      url.searchParams.delete('itinerary');
      url.hash = document.getElementById('contact') ? 'contact' : '';
      window.history.replaceState(null, '', url);
    }
    previousFocus.current?.focus({ preventScroll: true });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set('source', 'inquiry');
    const signature = JSON.stringify(Array.from(data.entries()));
    if (lastRequest.current?.signature !== signature) lastRequest.current = { signature, key: crypto.randomUUID() };
    sending.current = true;
    setPending(true);
    setStatus('');
    try {
      const response = await fetch('/api/inquiry', { method: 'POST', headers: { 'Idempotency-Key': lastRequest.current.key }, body: data });
      const body = await response.json() as { message: string };
      setStatus(body.message);
      if (response.ok) { form.reset(); lastRequest.current = null; }
    } catch {
      setStatus('We could not send your inquiry. Please try again or email us directly.');
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <dialog id="inquiry" className="inquiry-dialog" ref={dialog} onClose={close} onKeyDown={keepDialogFocus} aria-labelledby="inquiry-heading">
      <button className="inquiry-close" type="button" aria-label="Close inquiry" onClick={() => dialog.current?.close()}>×</button>
      <h2 id="inquiry-heading">Plan Your Trip</h2>
      <form action="/api/inquiry" method="post" onSubmit={submit} aria-busy={pending}>
        {itinerary && <label>Selected itinerary<textarea name="interested_in" value={itinerary} rows={2} readOnly /></label>}
        <label>Your name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <fieldset className="inquiry-destinations">
          <legend>Where to?</legend>
          <div>
            {['Serengeti', 'Ngorongoro', 'Tarangire', 'Zanzibar'].map(park => (
              <label key={park}><input name="destination" type="checkbox" value={park} />{park}</label>
            ))}
          </div>
        </fieldset>
        <div className="inquiry-grid">
          <label>Days<input name="days" type="number" min={1} max={365} inputMode="numeric" /></label>
          <label>Travellers<input name="travellers" type="number" min={1} max={999} inputMode="numeric" /></label>
          <label>Lodge style<select name="lodge"><option value="">Any style</option><option>Budget</option><option>Mid-range</option><option>Luxury</option></select></label>
          <label>Travel month<input name="month" type="month" /></label>
        </div>
        <label>Tell us about your trip<textarea key={trip} name="message" rows={3} required minLength={10} maxLength={3000} defaultValue={trip ? `I am interested in ${trip}.\n` : ''} /></label>
        <label hidden>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
        <button className="site-plan" disabled={pending}>{pending ? 'Sending…' : 'Send inquiry'}</button>
        <p role="status">{status}</p>
        <a href={`mailto:${email}`}>{email}</a>
      </form>
    </dialog>
  );
}
