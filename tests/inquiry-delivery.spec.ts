import { expect, test } from '@playwright/test';
import { POST } from '../app/api/inquiry/route';

const settings = ['RESEND_API_KEY', 'INQUIRY_FROM', 'INQUIRY_TO', 'PORTAL_FORM_KEY', 'VERCEL'] as const;
const originalSettings = Object.fromEntries(settings.map(key => [key, process.env[key]]));
const originalFetch = globalThis.fetch;
const endpoint = 'https://ekarua.example/api/inquiry';
const portalEndpoint = 'https://safari-digital-portal.vercel.app/api/inquiries';
const key = 'ff20df0e-57f1-4749-ac0d-7256e037471e';
const form = { name: 'A', email: 'traveller@example.com', message: 'Please help me plan a Tanzania safari.' };
const outbound: { url: string; method: string | undefined; headers: Headers; body: Record<string, unknown> }[] = [];
let providerResponse: () => Response;
let portalResponse: () => Response;

function request(fields: Record<string, string> = form, headers?: HeadersInit) {
  return new Request(endpoint, { method: 'POST', headers, body: new URLSearchParams(fields) });
}

test.beforeEach(() => {
  process.env.RESEND_API_KEY = 'test-key';
  process.env.INQUIRY_FROM = 'Ekarua <safaris@example.com>';
  process.env.INQUIRY_TO = 'delivered@resend.dev';
  delete process.env.PORTAL_FORM_KEY;
  delete process.env.VERCEL;
  outbound.length = 0;
  providerResponse = () => Response.json({ id: 'simulated-email-id' });
  portalResponse = () => Response.json({ ok: true });
  globalThis.fetch = async (url, init) => {
    outbound.push({ url: String(url), method: init?.method, headers: new Headers(init?.headers), body: JSON.parse(String(init?.body)) });
    return String(url) === portalEndpoint ? portalResponse() : providerResponse();
  };
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const key of settings) {
    const value = originalSettings[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

test('inquiry sends structured trip preferences to Resend and reuses its retry key', async () => {
  const data = new FormData();
  for (const [name, value] of Object.entries({ ...form, source: 'inquiry', days: '7', travellers: '3', lodge: 'Mid-range' })) data.set(name, value);
  data.append('destination', 'Serengeti');
  data.append('destination', 'Serengeti');
  data.append('destination', 'Zanzibar');
  for (const status of [502, 200]) {
    providerResponse = status === 502 ? () => Response.json({ message: 'Internal detail' }, { status: 500 }) : () => Response.json({ id: 'simulated-email-id' });
    const response = await POST(new Request(endpoint, { method: 'POST', body: data, headers: { Origin: new URL(endpoint).origin, 'Idempotency-Key': key } }));
    expect(response.status).toBe(status);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(JSON.stringify(await response.json())).not.toContain('Internal detail');
  }
  expect(outbound).toHaveLength(2);
  expect(outbound[0].url).toBe('https://api.resend.com/emails');
  expect(outbound[0].method).toBe('POST');
  expect(outbound[0].headers.get('Authorization')).toBe('Bearer test-key');
  expect(outbound.map(send => send.headers.get('Idempotency-Key'))).toEqual([key, key]);
  expect(outbound[0].body).toMatchObject({
    from: 'Ekarua <safaris@example.com>', to: ['delivered@resend.dev'], reply_to: form.email,
    subject: 'New inquiry — A', tags: [{ name: 'form', value: 'inquiry' }],
    text: expect.stringContaining('Destinations: Serengeti, Zanzibar\nDays: 7\nTravellers: 3\nLodge style: Mid-range'),
  });
});

test('trip planner sends the entire trip brief and only uses the configured recipient', async () => {
  const message = 'Trip planner request\nExperiences: Zanzibar beach\nCountry of residence: Kenya\nPreferred contact: WhatsApp';
  const response = await POST(request({ ...form, source: 'planner', message, to: 'unused@example.com' }));
  expect(response.status).toBe(200);
  expect(outbound[0].body).toMatchObject({
    to: ['delivered@resend.dev'], reply_to: form.email,
    subject: 'New trip request — A', tags: [{ name: 'form', value: 'planner' }],
    text: `From: A\nEmail: ${form.email}\n\nCame from: Website · Trip planner\n\n${message}`,
    html: expect.stringContaining('Trip brief'),
  });
});

test('the enquiry dialog supplies the tour, preferences and request attribution to the portal', async () => {
  process.env.PORTAL_FORM_KEY = 'test-portal-key';
  process.env.VERCEL = '1';
  const response = await POST(request({ ...form, source: 'inquiry', travellers: '4', month: '2027-07' }, {
    Referer: 'https://ekarua.example/?trip=Serengeti+Safari&utm_source=search&utm_medium=cpc&utm_campaign=summer&fbclid=click-id',
    Cookie: '_fbc=fb.1.test; _fbp=fb.1.browser; unrelated=discard-me',
    'User-Agent': 'Portal test browser',
    'X-Vercel-Forwarded-For': '192.0.2.30',
    'X-Forwarded-For': '192.0.2.31',
    'Idempotency-Key': key,
  }));
  expect(response.status).toBe(200);
  expect(outbound.map(send => send.url)).toEqual(['https://api.resend.com/emails', portalEndpoint]);
  expect(outbound[1].method).toBe('POST');
  expect(outbound[1].headers.get('X-Portal-Key')).toBe('test-portal-key');
  expect(outbound[1].headers.get('Idempotency-Key')).toBe(key);
  expect(outbound[1].body).toEqual({
    ...form, interested_in: 'Serengeti Safari', travellers: '4', travel_dates: '2027-07',
    utm_source: 'search', utm_medium: 'cpc', utm_campaign: 'summer', fbclid: 'click-id',
    fbc: 'fb.1.test', fbp: 'fb.1.browser',
    client_ip_address: '192.0.2.30', client_user_agent: 'Portal test browser',
  });
});

test('the planner forwards its contact and travel fields and omits absent data', async () => {
  process.env.PORTAL_FORM_KEY = 'test-portal-key';
  const details = {
    phone: '+254712345678', country: 'Kenya', interested_in: 'Wildlife safari, Zanzibar beach',
    travel_dates: 'August 2027', travellers: 'With family · 2 adults, 1 child',
  };
  expect((await POST(request({ ...form, ...details, source: 'planner' }, {
    Referer: 'https://unrelated.example/?utm_source=foreign',
    Cookie: '_fbc=%ZZ',
    'X-Forwarded-For': 'not an IP address',
  }))).status).toBe(200);
  expect(outbound[1].body).toEqual({ ...form, ...details });
  expect(outbound[0].body.text).toContain(`Interested in: ${details.interested_in}`);
  expect(outbound[0].body.text).toContain(`Travel dates: ${details.travel_dates}`);
  expect(outbound[0].body.text).toContain(form.message);
});

test('the selected itinerary is sent to email and the portal independently of the message', async () => {
  process.env.PORTAL_FORM_KEY = 'test-portal-key';
  const itinerary = 'Group Safari with Lake Eyasi & Mulala Village';
  const response = await POST(request({ ...form, source: 'inquiry', interested_in: itinerary }));
  expect(response.status).toBe(200);
  expect(outbound[0].body.subject).toBe(`New inquiry — ${form.name} · ${itinerary}`);
  expect(outbound[0].body.text).toContain(`Interested in: ${itinerary}`);
  expect(outbound[0].body.text).toContain(form.message);
  expect(outbound[1].body).toEqual({ ...form, interested_in: itinerary });
});

test('a portal error leaves the existing email and guest confirmation intact', async () => {
  process.env.PORTAL_FORM_KEY = 'test-portal-key';
  for (const failure of [
    () => new Response('Internal portal detail', { status: 500 }),
    () => { throw new DOMException('Portal timeout', 'TimeoutError'); },
  ]) {
    portalResponse = failure;
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ message: 'Your inquiry was sent.' });
  }
  expect(outbound.map(send => send.url)).toEqual([
    'https://api.resend.com/emails', portalEndpoint, 'https://api.resend.com/emails', portalEndpoint,
  ]);
});

test('unaccepted emails and honeypot submissions are not forwarded to the portal', async () => {
  process.env.PORTAL_FORM_KEY = 'test-portal-key';
  expect((await POST(request({ company: 'filled' }))).status).toBe(200);
  expect(outbound).toHaveLength(0);
  providerResponse = () => new Response(null, { status: 500 });
  expect((await POST(request())).status).toBe(502);
  expect(outbound.map(send => send.url)).toEqual(['https://api.resend.com/emails']);
});

test('the branded email escapes guest text and links directly to the guest and the portal', async () => {
  const response = await POST(request({
    ...form,
    name: 'A & <Guest>',
    email: 'guest+quote?extra#tag@example.com',
    interested_in: 'Private <Safari>',
    message: 'Hello Ekarua.\n<second line>',
  }));
  expect(response.status).toBe(200);
  const { html, text, reply_to: replyTo } = outbound[0].body;
  expect(replyTo).toBe('guest+quote?extra#tag@example.com');
  expect(html).toContain('Ekarua Wild Safaris');
  expect(html).toContain('New inquiry from A &amp; &lt;Guest&gt;');
  expect(html).toContain('Private &lt;Safari&gt;');
  expect(html).toContain('Hello Ekarua.<br>&lt;second line&gt;');
  expect(html).toContain('href="mailto:guest%2Bquote%3Fextra%23tag@example.com"');
  expect(html).toContain('Reply by email');
  expect(html).toContain('href="https://safari-digital-portal.vercel.app/"');
  expect(html).not.toContain('Travel dates');
  expect(text).toContain('Hello Ekarua.\n<second line>');
});

test('missing configuration and rejected sends never claim success', async () => {
  delete process.env.RESEND_API_KEY;
  expect((await POST(request())).status).toBe(503);
  expect(outbound).toHaveLength(0);
  process.env.RESEND_API_KEY = 'test-key';
  for (const status of [401, 403, 429]) {
    providerResponse = () => new Response('Internal detail', { status });
    expect((await POST(request())).status).toBe(503);
  }
  providerResponse = () => Response.json({});
  expect((await POST(request())).status).toBe(502);
  providerResponse = () => { throw new DOMException('Provider timeout', 'TimeoutError'); };
  expect((await POST(request())).status).toBe(502);
});

test('request checks and honeypot keep invalid submissions away from Resend', async () => {
  expect((await POST(request(form, { Origin: 'https://unrelated.example' }))).status).toBe(403);
  expect((await POST(request(form, { 'Sec-Fetch-Site': 'cross-site' }))).status).toBe(403);
  expect((await POST(request(form, { 'Content-Type': 'application/x-www-form-urlencoded-extra' }))).status).toBe(415);
  expect((await POST(request({ ...form, message: 'x'.repeat(18_000) }))).status).toBe(413);
  expect((await POST(request({ ...form, email: 'a@example.com,b@example.com' }))).status).toBe(400);
  expect((await POST(request({ ...form, source: 'unknown' }))).status).toBe(400);
  expect((await POST(request(form, { 'Idempotency-Key': '0'.repeat(36) }))).status).toBe(400);
  expect((await POST(request({ company: 'filled' }))).status).toBe(200);
  expect(outbound).toHaveLength(0);
});

test('a same-origin form works when Next uses its internal host for the request URL', async () => {
  const response = await POST(request(form, {
    Origin: 'https://safaris.example', Host: 'safaris.example', 'Sec-Fetch-Site': 'same-origin',
  }));
  expect(response.status).toBe(200);
  expect(outbound).toHaveLength(1);
});

test('the Vercel fallback limiter caps outbound sends from one proxy-confirmed IP', async () => {
  process.env.VERCEL = '1';
  const requests = async (ip: string) => POST(request(form, { 'x-vercel-forwarded-for': ip }));
  for (let i = 0; i < 6; i++) expect((await requests('192.0.2.10')).status).toBe(200);
  const limited = await requests('192.0.2.10');
  expect(limited.status).toBe(429);
  expect(Number(limited.headers.get('Retry-After'))).toBeGreaterThan(0);
  expect(outbound).toHaveLength(6);
  expect((await requests('192.0.2.11')).status).toBe(200);
});
