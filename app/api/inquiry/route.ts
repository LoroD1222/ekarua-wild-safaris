import { NextResponse } from 'next/server';
import { email } from '../../site';

function result(message: string, status: number) {
  return NextResponse.json({ message }, { status });
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return result('Please submit your inquiry from this website.', 403);
  if (Number(request.headers.get('content-length')) > 16_384) return result('Your inquiry is too large.', 413);
  const contentType = request.headers.get('content-type') || '';
  if (!/^(multipart\/form-data|application\/x-www-form-urlencoded)/i.test(contentType)) {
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
      if (length > 16_384) {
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

  if (name.length < 2 || name.length > 100 || replyTo.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo) || message.length < 10 || message.length > 3000) {
    return result('Enter your name, a valid email address, and at least 10 characters about your trip.', 400);
  }

  const requestId = request.headers.get('Idempotency-Key');
  if (requestId && !/^[a-f0-9-]{36}$/i.test(requestId)) return result('Please reopen the form and try again.', 400);

  const destinations = [...new Set(fields.getAll('destination'))].filter(value =>
    typeof value === 'string' && ['Serengeti', 'Ngorongoro', 'Tarangire', 'Zanzibar'].includes(value));
  const days = read('days');
  const travellers = read('travellers');
  const lodge = read('lodge');
  const month = read('month');
  const preferences = [
    destinations.length ? `Destinations: ${destinations.join(', ')}` : '',
    /^[1-9]\d{0,2}$/.test(days) && Number(days) <= 365 ? `Days: ${days}` : '',
    /^[1-9]\d{0,2}$/.test(travellers) ? `Travellers: ${travellers}` : '',
    ['Budget', 'Mid-range', 'Luxury'].includes(lodge) ? `Lodge style: ${lodge}` : '',
    /^\d{4}-(0[1-9]|1[0-2])$/.test(month) ? `Travel month: ${month}` : '',
  ].filter(Boolean).join('\n');

  const { RESEND_API_KEY, INQUIRY_FROM, INQUIRY_TO } = process.env;
  if (!RESEND_API_KEY || !INQUIRY_FROM) {
    return result('The inquiry form is currently unavailable. Please contact us by email or WhatsApp.', 503);
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json', ...(requestId ? { 'Idempotency-Key': requestId } : {}) },
      body: JSON.stringify({
        from: INQUIRY_FROM, to: [INQUIRY_TO || email], reply_to: replyTo,
        subject: 'New Ekarua safari inquiry', text: `From: ${name}\nEmail: ${replyTo}\n\n${[preferences, message].filter(Boolean).join('\n\n')}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return result('Your inquiry was sent.', 200);
  } catch {
    return result('We could not send your inquiry. Please try again or email us directly.', 502);
  }

  return result('We could not send your inquiry. Please try again or email us directly.', 502);
}
