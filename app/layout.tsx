import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { poppins, sigmar, sigmarOne, kaushan } from './fonts';
import { email, name, phone, siteUrl } from './site';
import { StandardFooter } from '../design/standard-footer';
import { InquiryDialog } from '../components/inquiry';
import { WhatsAppChat } from '../components/whatsapp-chat';
import './globals.css';
import './contrast.css';

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: name, template: '%s | Ekarua Wild Safaris' },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'TravelAgency',
    name, url: siteUrl.origin, email, telephone: phone,
    address: { '@type': 'PostalAddress', addressLocality: 'Arusha', addressCountry: 'TZ' },
  };
  return (
    <html lang="en" className={`${poppins.variable} ${sigmar.variable} ${sigmarOne.variable} ${kaushan.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
        <Analytics />
        <StandardFooter />
        <InquiryDialog />
        <WhatsAppChat />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
