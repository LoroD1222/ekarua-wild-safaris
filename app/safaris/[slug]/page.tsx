import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { classicSafariSlug, itineraries, stagePhotoOptions, tripCover, tripDuration, tripStops, tripUrl } from '../../../content/itineraries';
import { tripOverviewPhotos, uniqueStagePhotos } from '../../../content/itinerary-photos';
import { itineraryHighlights } from '../../../content/itinerary-overview';
import { sanityProjectId } from '../../../sanity/env';
import { getItineraryBySlug, getItineraryCards } from '../../../sanity/itineraries';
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
import { ItineraryPhotoCredits } from '../../../design/itinerary-photo-credits';
import { siteUrl, tripPath } from '../../site';

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;
export function generateStaticParams() {
  if (sanityProjectId) return [];
  return itineraries.filter(trip => tripUrl(trip) !== tripPath).map(({ slug }) => ({ slug }));
}

async function getTrip({ params }: Props) {
  const { slug } = await params;
  return await getItineraryBySlug(slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const trip = await getTrip(props);
  const title = tripDuration(trip) + ' · ' + trip.title;
  const description = trip.summary || trip.overview[0]?.split(/(?<=[.!?])\s/)[0] || trip.title;
  const url = new URL(tripUrl(trip), siteUrl).href;
  const cover = tripCover(trip);
  const images = [{ url: cover.src, alt: cover.alt }];
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images }, twitter: { card: 'summary_large_image', title, description, images } };
}

export default async function ItineraryPage(props: Props) {
  const [trip, cards] = await Promise.all([getTrip(props), getItineraryCards().catch(() => [])]);
  const cover = tripCover(trip);
  const stops = tripStops(trip);
  const mapPath = trip.slug === '4-days-wildlife-bushmen-experience' ? 'open'
    : trip.slug === classicSafariSlug && stops[0]?.days.includes(trip.days) ? 'loop'
    : 'markers';
  const inquiry = tripDuration(trip) + ' · ' + trip.title;
  const url = new URL(tripUrl(trip), siteUrl).href;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'TouristTrip', name: inquiry, url, description: trip.overview.join(' '), itinerary: {
        '@type': 'ItemList', itemListElement: trip.stages.map((stage, i) => ({ '@type': 'ListItem', position: i + 1, name: stage.label + ' · ' + stage.name })),
      } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl.origin },
        { '@type': 'ListItem', position: 2, name: 'Itineraries', item: new URL('/safaris', siteUrl).href },
        { '@type': 'ListItem', position: 3, name: trip.title, item: url },
      ] },
    ],
  };
  const stages = uniqueStagePhotos(trip.stages, [cover.src], stage => stagePhotoOptions(stage.place || stage.name));
  const days = stages.map((stage, index) => ({
    ...stage, number: index + 1, title: stage.name, place: stage.place || '', meals: stage.meals || [],
  }));
  const reserved = [cover.src, ...stages.flatMap(stage => [stage.photo?.src, stage.stay?.photo?.src].filter(src => src !== undefined))];
  const locations = [...trip.destination, ...stops.map(stop => stop.name)];
  const photos = tripOverviewPhotos(trip, locations, reserved);
  const alternatives = cards.filter(card => card.slug !== trip.slug);
  const sameCategory = alternatives.filter(card => card.category === trip.category);
  const related = [...sameCategory, ...alternatives.filter(card => card.category !== trip.category)].slice(0, 3);
  const creditedPhotos = [cover, ...related.map(tripCover)].filter(photo => photo.credit);
  const note = trip.slug === '4-days-tanzanias-iconic-safari-circuit'
    ? 'The four-day package also lists a fifth departure day. Your planner will confirm the duration and return transfer in your quote.'
    : undefined;
  return <div className="stage single-trip">
    <main id="main">
      <Hero trip={trip} />
      <JumpLinks trip={trip} />
      <Overview trip={trip} managed={Boolean(sanityProjectId)} photos={photos} note={note} />
      <Highlights items={itineraryHighlights(trip)} />
      {!!days.length && <Days title={trip.title} days={days} stops={stops.length > 1 ? stops : []} path={mapPath}
        migration={false} quoteHref={`/?trip=${encodeURIComponent(inquiry)}#inquiry`} />}
      <Included included={trip.included} excluded={trip.excluded} />
      <div className="trip-reviews-band"><ReviewsArt /><Reviews /></div>
      <Related trips={related} />
      <Faq />
      {creditedPhotos.length > 0 && <div className="px-[100px] pb-8"><ItineraryPhotoCredits photos={creditedPhotos} /></div>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </main>
  </div>;
}
