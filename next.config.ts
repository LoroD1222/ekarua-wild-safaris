import type { NextConfig } from 'next';
import itineraries from './content/itineraries.json';
import retiredItineraries from './content/retired-itineraries.json';

const development = process.env.NODE_ENV === 'development';
const contentSecurityPolicy = [
  "default-src 'self'",
  // Next.js streams inline bootstrap scripts even on statically rendered pages.
  "script-src 'self' 'unsafe-inline'" + (development ? " 'unsafe-eval'" : ''),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  "connect-src 'self'" + (development ? ' ws: wss:' : ''),
  "worker-src 'self' blob:",
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [65, 75],
    remotePatterns: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ? [{
      protocol: 'https',
      hostname: 'cdn.sanity.io',
      pathname: `/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/${process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'}/**`,
    }] : [],
  },
  agentRules: false,
  devIndicators: false,
  async redirects() {
    return [
      { source: '/destination/arusha-national-park', destination: '/safaris?destination=Arusha', permanent: true },
      ...itineraries.flatMap(trip => trip.source
        ? [{ source: trip.source, destination: '/safaris/' + trip.slug, permanent: true }]
        : []),
      { source: '/tanzania-honeymoon-safari/6-day-dream-honeymoon-safari', destination: '/safaris/6-day-dream-honeymoon-safari', permanent: true },
      { source: '/tanzania-honeymoon-safari/7-day-honeymoon-safari-adventure', destination: '/safaris/7-day-honeymoon-safari-adventure', permanent: true },
      { source: '/zanzibar-beach/4-days-zanzibar-honeymoon-tour', destination: '/safaris/4-days-zanzibar-honeymoon-tour', permanent: true },
      { source: '/zanzibar-beach/5-days-zanzibar-beach-tour', destination: '/safaris/5-days-zanzibar-beach-tour', permanent: true },
      ...retiredItineraries.flatMap(({ slug, source, destination }) => [
        { source: '/safaris/' + slug, destination, permanent: true },
        { source, destination, permanent: true },
      ]),
    ];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Content-Security-Policy', value: contentSecurityPolicy },
      ],
    }];
  },
};

export default config;
