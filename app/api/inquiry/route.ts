import { isIP } from 'node:net';
import { NextResponse } from 'next/server';
import { email } from '../../site';
import { inquiryPage, optionalText, sendPortalInquiry } from './portal';

const maxBodyBytes = 16_384;
const sendWindowMs = 10 * 60_000;
const sendLimit = 6;
const maxClients = 4096;
const attempts = new Map<string, { count: number; resetAt: number }>();
let sweepAt = 0;
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const emailAddress = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
const unavailable = 'The inquiry form is currently unavailable. Please contact us by email or WhatsApp.';
const sendFailed = 'We could not send your inquiry. Please try again or email us directly.';

function result(message: string, status: number, retryAfter?: number) {
  const headers = new Headers({ 'Cache-Control': 'no-store' });
  if (retryAfter) headers.set('Retry-After', String(retryAfter));
  return NextResponse.json({ message }, { status, headers });
}

function secondsUntilRetry(request: Request) {
  // Only trust the proxy-provided IP on Vercel. This limit is local to each instance.
  const ip = request.headers.get('x-vercel-forwarded-for');
  if (process.env.VERCEL !== '1' || !ip || !isIP(ip)) return 0;

  const now = Date.now();
  if (now >= sweepAt) {
    for (const [client, entry] of attempts) if (entry.resetAt <= now) attempts.delete(client);
    sweepAt = now + 60_000;
  }

  const entry = attempts.get(ip);
  if (entry && entry.resetAt > now) {
    if (entry.count >= sendLimit) return Math.ceil((entry.resetAt - now) / 1000);
    entry.count += 1;
    return 0;
  }
  if (!entry && attempts.size >= maxClients) return 60;
  attempts.set(ip, { count: 1, resetAt: now + sendWindowMs });
  return 0;
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const site = request.headers.get('sec-fetch-site');
  const url = new URL(request.url);
  const host = request.headers.get('host');
  const browserOrigin = host && `${process.env.VERCEL === '1' ? 'https:' : url.protocol}//${host}`;
  // Next can use its internal server address for the URL behind a proxy.
  if (site === 'cross-site' || site === 'same-site' || (origin && origin !== url.origin && origin !== browserOrigin)) {
    return result('Please submit your inquiry from this website.', 403);
  }
  if (Number(request.headers.get('content-length')) > maxBodyBytes) return result('Your inquiry is too large.', 413);
  const contentType = request.headers.get('content-type') || '';
  if (!/^(multipart\/form-data|application\/x-www-form-urlencoded)(?:\s*;|$)/i.test(contentType)) {
    return result('Use the inquiry form to send your message.', 415);
  }

  let fields: FormData;
  try {
    const reader = request.body?.getReader();
    if (!reader) return result('Your inquiry is empty.', 400);
    const chunks: Uint8Array[] = [];
    let length = 0;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBodyBytes) {
        await reader.cancel();
        return result('Your inquiry is too large.', 413);
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    fields = await new Response(bytes, { headers: { 'Content-Type': contentType } }).formData();
  } catch {
    return result('Could not read your inquiry.', 400);
  }

  const read = (key: string) => typeof fields.get(key) === 'string' ? String(fields.get(key)).trim() : '';
  const name = read('name');
  const replyTo = read('email');
  const message = read('message');
  if (read('company')) return result('Your inquiry was sent.', 200);

  if (!name || name.length > 100 || /[\r\n\0]/.test(name) || replyTo.length > 254 ||
      !emailAddress.test(replyTo) || message.length < 10 || message.length > 3000) {
    return result('Enter your name, a valid email address, and at least 10 characters about your trip.', 400);
  }

  const requestId = request.headers.get('Idempotency-Key');
  if (requestId && !uuid.test(requestId)) return result('Please reopen the form and try again.', 400);
  const source = read('source');
  if (source && source !== 'inquiry' && source !== 'planner') return result('Use the inquiry form to send your message.', 400);

  const page = inquiryPage(request, url.origin, browserOrigin);
  const itinerary = source === 'planner' ? undefined
    : optionalText(page?.searchParams.get('itinerary'), 300) ?? optionalText(read('interested_in'), 300);
  const destinations = [...new Set(fields.getAll('destination'))].filter(value =>
    typeof value === 'string' && ['Serengeti', 'Ngorongoro', 'Tarangire', 'Zanzibar'].includes(value));
  const days = read('days');
  const travellers = read('travellers');
  const lodge = read('lodge');
  const month = read('month');
  const travelMonth = /^\d{4}-(0[1-9]|1[0-2])$/.test(month) ? month : undefined;
  const preferences = [
    itinerary ? `Itinerary: ${itinerary}` : '',
    destinations.length ? `Destinations: ${destinations.join(', ')}` : '',
    /^[1-9]\d{0,2}$/.test(days) && Number(days) <= 365 ? `Days: ${days}` : '',
    /^[1-9]\d{0,2}$/.test(travellers) ? `Travellers: ${travellers}` : '',
    ['Budget', 'Mid-range', 'Luxury'].includes(lodge) ? `Lodge style: ${lodge}` : '',
    travelMonth ? `Travel month: ${travelMonth}` : '',
  ].filter(Boolean).join('\n');

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.INQUIRY_FROM?.trim();
  const to = process.env.INQUIRY_TO?.trim() || email;
  if (!apiKey || !from || !emailAddress.test(to)) return result(unavailable, 503);

  const retryAfter = secondsUntilRetry(request);
  if (retryAfter) return result('You’ve sent several requests. Please wait a few minutes or email our team.', 429, retryAfter);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', ...(requestId ? { 'Idempotency-Key': requestId } : {}) },
      body: JSON.stringify({
        from, to: [to], reply_to: replyTo,
        subject: source === 'planner' ? 'New Ekarua trip planner request' : 'New Ekarua safari inquiry',
        tags: [{ name: 'form', value: source || 'inquiry' }],
        text: `From: ${name}\nEmail: ${replyTo}\n\n${[preferences, message].filter(Boolean).join('\n\n')}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) {
      const receipt = await response.json();
      if (typeof receipt?.id === 'string' && receipt.id) {
        const phone = read('phone');
        const details = source === 'planner' ? {
          phone: /^\+[1-9]\d{1,14}$/.test(phone) ? phone : undefined,
          country: optionalText(read('country'), 100),
          interested_in: optionalText(read('interested_in'), 300),
          travel_dates: optionalText(read('travel_dates'), 200),
          travellers: optionalText(travellers, 200),
        } : {
          interested_in: itinerary ?? optionalText(page?.searchParams.get('trip'), 300),
          travel_dates: travelMonth,
          travellers: /^[1-9]\d{0,2}$/.test(travellers) ? travellers : undefined,
        };
        await sendPortalInquiry({ name, email: replyTo, message, ...details }, request, page, requestId);
        return result('Your inquiry was sent.', 200);
      }
      console.warn('Resend returned no email ID.');
    } else {
      await response.body?.cancel();
      console.warn('Resend did not accept an inquiry.', { status: response.status });
      if ([401, 403, 429].includes(response.status)) return result(unavailable, 503);
    }
  } catch {
    console.warn('Unable to complete the Resend request.');
  }

  return result(sendFailed, 502);
}
