import type { NextConfig } from 'next';
import itineraries from './content/itineraries.json';

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ? [{
      protocol: 'https',
      hostname: 'cdn.sanity.io',
      pathname: `/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/${process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'}/**`,
    }] : [],
  },
  agentRules: false,
  devIndicators: false,
  async redirects() {
    return itineraries.map(trip => ({ source: trip.source, destination: '/safaris/' + trip.slug, permanent: true }));
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'" },
      ],
    }];
  },
};

export default config;
