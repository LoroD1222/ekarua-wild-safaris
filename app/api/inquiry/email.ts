import { name as brand } from '../../site';

type InquiryEmail = {
  guest: string;
  replyTo: string;
  message: string;
  planner: boolean;
  interest?: string;
  fields: [label: string, value: string | undefined][];
};

const entities: Record<string, string> = {
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => entities[character]);
}

export function buildInquiryEmail({ guest, replyTo, message, planner, interest, fields }: InquiryEmail) {
  const type = planner ? 'Trip planner' : 'Inquiry form';
  const heading = planner ? 'New trip request' : 'New inquiry';
  const subject = `${heading} — ${guest}${interest ? ` · ${interest}` : ''}`;
  const mailto = `mailto:${encodeURIComponent(replyTo).replace('%40', '@')}`;
  const receivedVia = `Website · ${type}`;
  const row = (label: string, valueHtml: string) => `
    <tr>
      <th scope="row" align="left" width="38%" valign="top" style="padding:11px 12px 11px 0;border-bottom:1px solid #ded6cb;color:#614e3f;font-size:14px;font-weight:normal">${escapeHtml(label)}</th>
      <td valign="top" style="padding:11px 0;border-bottom:1px solid #ded6cb;font-size:14px;font-weight:bold;overflow-wrap:anywhere;word-break:break-word">${valueHtml}</td>
    </tr>`;
  const details = fields.filter((field): field is [string, string] => Boolean(field[1]));
  const rows = details.map(([label, value]) => row(label, escapeHtml(value))).join('')
    + row('Email', `<a href="${escapeHtml(mailto)}" style="color:#864300;text-decoration:underline">${escapeHtml(replyTo)}</a>`)
    + row('Came from', receivedVia);

  return {
    subject,
    text: [
      `From: ${guest}`,
      `Email: ${replyTo}`,
      '',
      ...details.map(([label, value]) => `${label}: ${value}`),
      `Came from: ${receivedVia}`,
      '',
      message,
    ].join('\n'),
    html: `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
  <body style="margin:0;padding:0;background:#f7f1e7;color:#2a1d13;font-family:Arial,Helvetica,sans-serif">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f7f1e7">
      <tr><td align="center" style="padding:20px 12px">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border-radius:12px">
          <tr><td style="padding:24px;border-top:4px solid #f58b00;border-radius:12px">
            <p style="margin:0 0 18px;color:#864300;font-size:14px;font-weight:bold;letter-spacing:0.5px">${brand}</p>
            <h1 style="margin:0 0 8px;font-size:24px;line-height:1.25;overflow-wrap:anywhere">${heading} from ${escapeHtml(guest)}</h1>
            <p style="margin:0 0 18px;color:#614e3f;font-size:14px;line-height:1.5">A guest submitted a request on the Ekarua website.</p>
            <table aria-label="Inquiry summary" width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed;line-height:1.45">${rows}</table>
            <div style="margin:20px 0;padding:16px;background:#f7f1e7;border-radius:8px">
              <h2 style="margin:0 0 8px;font-size:14px">${planner ? 'Trip brief' : 'Guest message'}</h2>
              <p style="margin:0;font-size:14px;line-height:1.5;overflow-wrap:anywhere;word-break:break-word">${escapeHtml(message).replace(/\r\n?|\n/g, '<br>')}</p>
            </div>
            <a href="${escapeHtml(mailto)}" style="display:inline-block;margin:0 8px 8px 0;padding:12px 16px;border:1px solid #864300;border-radius:8px;color:#864300;font-size:14px;font-weight:bold;text-decoration:none">Reply by email</a>
            <a href="https://safari-digital-portal.vercel.app/" style="display:inline-block;margin:0 0 8px;padding:13px 16px;border-radius:8px;background:#864300;color:#ffffff;font-size:14px;font-weight:bold;text-decoration:none">Open portal</a>
            <p style="margin:12px 0 0;color:#614e3f;font-size:12px;line-height:1.5">Replying to this email goes straight to the guest.</p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`,
  };
}
