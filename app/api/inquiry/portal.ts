import { isIP } from 'node:net';

const endpoint = 'https://safari-digital-portal.vercel.app/api/inquiries';

type Inquiry = {
  name: string;
  email: string;
  message: string;
  phone?: string;
  country?: string;
  interested_in?: string;
  travel_dates?: string;
  travellers?: string;
};

export function optionalText(value: string | null | undefined, maxLength: number) {
  const text = value?.trim();
  return text && text.length <= maxLength && !/[\u0000-\u001f\u007f]/.test(text) ? text : undefined;
}

export function inquiryPage(request: Request, requestOrigin: string, browserOrigin: string | null) {
  const referer = request.headers.get('referer');
  const page = referer ? URL.parse(referer) : null;
  if (page && (page.origin === requestOrigin || page.origin === browserOrigin)) return page;
}

function cookie(request: Request, key: string) {
  const prefix = `${key}=`;
  const match = request.headers.get('cookie')?.split(';').map(part => part.trim()).find(part => part.startsWith(prefix));
  if (!match) return undefined;
  try {
    return optionalText(decodeURIComponent(match.slice(prefix.length)), 512);
  } catch {
    return undefined;
  }
}

function clientIp(request: Request) {
  const forwarded = request.headers.get('x-vercel-forwarded-for')
    ?? (process.env.VERCEL === '1' ? null : request.headers.get('x-forwarded-for') ?? request.headers.get('x-real-ip'));
  const ip = forwarded?.split(',')[0].trim();
  return ip && isIP(ip) ? ip : undefined;
}

export async function sendPortalInquiry(inquiry: Inquiry, request: Request, page: URL | undefined, requestId: string | null) {
  const key = process.env.PORTAL_FORM_KEY?.trim();
  if (!key) {
    console.warn('Safari Digital portal delivery skipped because PORTAL_FORM_KEY is missing.');
    return;
  }

  try {
    const tags = page?.searchParams;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Portal-Key': key,
        ...(requestId ? { 'Idempotency-Key': requestId } : {}),
      },
      body: JSON.stringify({
        ...inquiry,
        utm_source: optionalText(tags?.get('utm_source'), 512),
        utm_medium: optionalText(tags?.get('utm_medium'), 512),
        utm_campaign: optionalText(tags?.get('utm_campaign'), 512),
        fbclid: optionalText(tags?.get('fbclid'), 512),
        fbc: cookie(request, '_fbc'),
        fbp: cookie(request, '_fbp'),
        client_ip_address: clientIp(request),
        client_user_agent: optionalText(request.headers.get('user-agent'), 1024),
      }),
      redirect: 'error',
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) console.warn('Safari Digital portal rejected an inquiry.', { status: response.status });
    await response.body?.cancel();
  } catch {
    console.warn('Unable to complete the Safari Digital portal request.');
  }
}
