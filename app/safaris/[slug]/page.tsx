import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { classicSafariSlug, itineraries, stagePhotoOptions, tripCover, tripDuration, tripPrice, tripStops, tripUrl } from '../../../content/itineraries';
import { uniqueStagePhotos } from '../../../content/itinerary-photos';
import { sanityProjectId } from '../../../sanity/env';
import { getItineraryBySlug } from '../../../sanity/itineraries';
import { ExpandDays } from '../../../components/controls';
import { ItineraryMap } from '../../../components/itinerary-map';
import { InquiryLink } from '../../../components/inquiry';
import { Navigation } from '../../../components/navigation';
import { siteUrl, tripPath } from '../../site';
import styles from './itinerary.module.css';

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
  const trip = await getTrip(props);
  const cover = tripCover(trip);
  const stops = tripStops(trip);
  const mapPath = trip.slug === '4-days-wildlife-bushmen-experience' ? 'open'
    : trip.slug === classicSafariSlug && stops[0]?.days.includes(trip.days) ? 'loop'
    : 'markers';
  const hasStages = trip.stages.length > 0;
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
  return <div className="stage">
    <main id="main" className={styles.page}>
      <div className={`${styles.hero} page-hero`}>
        <Image src={cover.src} alt={cover.alt} fill sizes="100vw" preload />
        <Navigation logo="/figma/image34-8e54cf5cab.webp" chevron="/figma/frame-99a7e2e4ed.svg" arrow="/figma/frame1-f03e1c299c.svg" />
        <div className={styles.heroCopy}>
          <nav aria-label="Breadcrumb"><Link href="/safaris">Itineraries</Link> / <Link href={'/safaris?type=' + encodeURIComponent(trip.category)}>{trip.category}</Link></nav>
          <h1>{trip.title}</h1>
          <div className={styles.meta}><span>{tripDuration(trip)}</span><span>{tripPrice(trip)}</span></div>
        </div>
        <small className={styles.caption}>{cover.alt}</small>
      </div>
      <div className={styles.body}>
        <div className={styles.intro}>
          <div><p className={styles.script}>{hasStages ? 'Trip overview' : 'Your day trip'}</p><h2>{hasStages ? 'About this journey' : 'What to expect'}</h2></div>
          <div>{trip.overview.map((text, i) => <p key={i}>{text}</p>)}
            {trip.slug === '4-days-tanzanias-iconic-safari-circuit' && <p className={styles.note}>The four-day package also lists a fifth departure day. Your planner will confirm the duration and return transfer in your quote.</p>}
          </div>
        </div>
        <div className={styles.columns}>
          <aside className={styles.sidebar}>
            {stops.length > 1 && <div className={styles.mapCard}>
              <ItineraryMap title={trip.title} stops={stops} path={mapPath} dayDescriptions={trip.stages.map(stage => stage.paragraphs)} />
              <p>Explore the numbered stops to see their itinerary days.</p>
            </div>}
            <div className={styles.plan}>
              <p className={styles.script}>Plan this trip</p><h2>Make it yours</h2>
              <p>Tell our Arusha team your travel dates and who’s joining you.</p>
              <InquiryLink trip={inquiry} className={styles.cta}>Request a quote <span aria-hidden="true">↗</span></InquiryLink>
            </div>
          </aside>
          <div className={styles.program}>
            {hasStages && <section aria-labelledby="program-title">
              <p className={styles.script}>{trip.days === 1 ? 'Through the day' : 'Day by day'}</p>
              <div className={styles.sectionHeader}><h2 id="program-title">Your itinerary</h2>
                {trip.days > 1 && <ExpandDays className={styles.expand} />}</div>
              <div id="trip-timeline" className={styles.timeline}>{stages.map((stage, index) => (
                <details className={'trip-day ' + styles.day} id={'trip-day-' + (index + 1)} key={index} open={index === 0}>
                  <summary><span className={styles.dayLabel}>{stage.label}</span><h3>{stage.name}</h3><span className={styles.chevron} aria-hidden="true">⌄</span></summary>
                  <div className={styles.dayBody}>
                    {stage.photo && <Image src={stage.photo.src} alt={stage.photo.alt} width={900} height={550} sizes="(max-width: 850px) 92vw, (max-width: 1440px) 800px, (max-width: 1920px) 62vw, 1170px" style={{ objectPosition: stage.photo.position }} />}
                    {stage.paragraphs.map((text, i) => <p key={i}>{text}</p>)}
                    {stage.note && <p><strong>Good to know</strong> {stage.note}</p>}
                    {stage.stay && <p><strong>Accommodation</strong> {stage.stay.lodge}{stage.stay.area && ` · ${stage.stay.area}`}</p>}
                    {stage.stay?.photo && <figure>
                      <Image src={stage.stay.photo.src} alt={stage.stay.photo.alt} width={900} height={550} sizes="(max-width: 850px) 92vw, (max-width: 1440px) 800px, (max-width: 1920px) 62vw, 1170px" style={{ objectPosition: stage.stay.photo.position }} />
                      {stage.stay.caption && <figcaption>{stage.stay.caption}</figcaption>}
                    </figure>}
                    {!!stage.meals?.length && <p><strong>Meals</strong> {stage.meals.join(', ')}</p>}
                  </div>
                </details>
              ))}</div>
            </section>}
            <section aria-labelledby="included-title" className={styles.terms}>
              <p className={styles.script}>Trip details</p><h2 id="included-title">What’s included</h2>
              <div className={styles.lists}>
                <div><h3>Included</h3><ul>{trip.included.map((text, i) => <li key={i}>{text}</li>)}</ul></div>
                <div><h3>Not included</h3><ul>{trip.excluded.map((text, i) => <li key={i}>{text}</li>)}</ul></div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </main>
  </div>;
}
