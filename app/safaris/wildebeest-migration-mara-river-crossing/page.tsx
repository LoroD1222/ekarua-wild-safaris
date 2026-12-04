import { notFound } from 'next/navigation';
import Hero from '../../../design/trip-hero';
import JumpLinks from '../../../design/trip-nav';
import Overview, { maraGallery } from '../../../design/trip-overview';
import Highlights from '../../../design/trip-highlights';
import Days from '../../../design/trip-days';
import Included from '../../../design/trip-included';
import Reviews from '../../../design/trip-testimonials';
import Related from '../../../design/trip-related';
import Faq from '../../../design/faq';
import { pageMetadata } from '../../metadata';
import { siteUrl, tripPath } from '../../site';
import { maraCover, maraHeading, maraSlug } from '../../../content/mara-river';
import { uniqueStagePhotos } from '../../../content/itinerary-photos';
import { itineraryHighlights, migrationHighlights } from '../../../content/itinerary-highlights';
import { migrationDays } from '../../../design/migration-days';
import { getItineraryBySlug } from '../../../sanity/itineraries';
import { sanityProjectId } from '../../../sanity/env';

export const revalidate = 60;

async function loadTrip() {
  return await getItineraryBySlug(maraSlug) ?? notFound();
}

export async function generateMetadata() {
  const trip = await loadTrip();
  const metadata = pageMetadata(tripPath, trip.cover?.src || maraCover.src);
  if (!sanityProjectId) return metadata;
  const title = maraHeading(trip);
  const description = trip.summary || trip.overview[0] || metadata.description;
  return {
    ...metadata, title, description,
    openGraph: { ...metadata.openGraph, title, description },
    twitter: { ...metadata.twitter, title, description },
  };
}

export default async function Itinerary() {
  const trip = await loadTrip();
  const managed = Boolean(sanityProjectId);
  const stageDays = managed ? trip.stages.map((stage, index) => {
    const originalStay = migrationDays.find(day => day.title === stage.name && `Day ${day.number}` === stage.label)?.stay;
    const stay = stage.stay?.lodge ? {
      ...stage.stay,
      description: stage.stay.description?.trim() || (stage.stay.lodge === originalStay?.lodge ? originalStay.description : undefined),
    } : stage.accommodationNote ? undefined : originalStay;
    return {
      ...stage,
      number: index + 1,
      title: stage.name,
      place: stage.place || '',
      meals: stage.meals || [],
      // Replace the old local Day 5 export, a second crop of the overview scene.
      photo: stage.photo?.src === '/figma/day-photo1-942d53b191.webp'
        ? migrationDays[4].photo
        : stage.photo,
      stay,
    };
  }) : migrationDays;
  const days = uniqueStagePhotos(stageDays, [
    (trip.cover ?? maraCover).src,
    ...maraGallery.map(photo => photo.src),
  ]);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristTrip',
        name: maraHeading(trip),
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
    <div className="stage single-trip migration-trip">
      <main id="main">
        <Hero trip={trip} />
        <JumpLinks trip={trip} />
        <Overview trip={trip} managed={managed} />
        <Highlights items={itineraryHighlights(trip, migrationHighlights)} />
        <Days title={maraHeading(trip)} days={days} stops={managed ? trip.routeStops ?? [] : undefined} />
        <Included included={managed ? trip.included : undefined} excluded={managed ? trip.excluded : undefined} />
        <Reviews />
        <Related />
        <Faq />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      </main>
    </div>
  );
}
