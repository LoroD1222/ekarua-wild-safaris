import { expect, test } from '@playwright/test';
import { POST } from '../app/api/inquiry/route';

const settings = ['RESEND_API_KEY', 'INQUIRY_FROM', 'INQUIRY_TO', 'VERCEL'] as const;
const originalSettings = Object.fromEntries(settings.map(key => [key, process.env[key]]));
const originalFetch = globalThis.fetch;
const endpoint = 'https://ekarua.example/api/inquiry';
const key = 'ff20df0e-57f1-4749-ac0d-7256e037471e';
const form = { name: 'A', email: 'traveller@example.com', message: 'Please help me plan a Tanzania safari.' };
const outbound: { url: string; method: string | undefined; headers: Headers; body: Record<string, unknown> }[] = [];
let providerResponse: () => Response;

function request(fields: Record<string, string> = form, headers?: HeadersInit) {
  return new Request(endpoint, { method: 'POST', headers, body: new URLSearchParams(fields) });
}

test.beforeEach(() => {
  process.env.RESEND_API_KEY = 'test-key';
  process.env.INQUIRY_FROM = 'Ekarua <safaris@example.com>';
  process.env.INQUIRY_TO = 'delivered@resend.dev';
  delete process.env.VERCEL;
  outbound.length = 0;
  providerResponse = () => Response.json({ id: 'simulated-email-id' });
  globalThis.fetch = async (url, init) => {
    outbound.push({ url: String(url), method: init?.method, headers: new Headers(init?.headers), body: JSON.parse(String(init?.body)) });
    return providerResponse();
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
    subject: 'New Ekarua safari inquiry', tags: [{ name: 'form', value: 'inquiry' }],
    text: expect.stringContaining('Destinations: Serengeti, Zanzibar\nDays: 7\nTravellers: 3\nLodge style: Mid-range'),
  });
});

test('trip planner sends the entire trip brief and only uses the configured recipient', async () => {
  const message = 'Trip planner request\nExperiences: Zanzibar beach\nCountry of residence: Kenya\nPreferred contact: WhatsApp';
  const response = await POST(request({ ...form, source: 'planner', message, to: 'unused@example.com' }));
  expect(response.status).toBe(200);
  expect(outbound[0].body).toMatchObject({
    to: ['delivered@resend.dev'], reply_to: form.email,
    subject: 'New Ekarua trip planner request', tags: [{ name: 'form', value: 'planner' }],
    text: `From: A\nEmail: ${form.email}\n\n${message}`,
  });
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
