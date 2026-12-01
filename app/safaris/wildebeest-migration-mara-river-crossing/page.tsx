import Hero from '../../../design/trip-hero';
import JumpLinks from '../../../design/trip-nav';
import Overview from '../../../design/trip-overview';
import Highlights from '../../../design/trip-highlights';
import Days from '../../../design/trip-days';
import Included from '../../../design/trip-included';
import Reviews from '../../../design/trip-testimonials';
import ReviewsArt from '../../../design/trip-reviews-art';
import Related from '../../../design/trip-related';
import Faq from '../../../design/faq';
import { StandardFooter } from '../../../design/standard-footer';
import { pageMetadata } from '../../metadata';
import { siteUrl, tripPath } from '../../site';

export const metadata = pageMetadata(tripPath, "/figma/hero-98514f3043.webp");

export default function Itinerary() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristTrip',
        name: '7-Day Wildebeest Migration: Mara River Crossing',
        url: new URL(tripPath, siteUrl).href,
        touristType: 'Safari travelers',
        itinerary: { '@type': 'Place', name: 'Serengeti National Park' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl.origin },
          { '@type': 'ListItem', position: 2, name: 'Itineraries', item: new URL('/safaris', siteUrl).href },
          { '@type': 'ListItem', position: 3, name: 'Mara River Crossing', item: new URL(tripPath, siteUrl).href },
        ],
      },
    ],
  };
  return (
    <div className="stage single-trip">
      <main id="main">
        <Hero />
        <JumpLinks />
        <Overview />
        <Highlights />
        <Days />
        <Included />
        <div className="trip-reviews-band"><ReviewsArt /><Reviews /></div>
        <Related />
        <Faq />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      </main>
      <StandardFooter />
    </div>
  );
}
