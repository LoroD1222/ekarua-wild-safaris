import Content from '../../design/safaris';
import { getItineraryCards } from '../../sanity/itineraries';
import { pageMetadata } from '../metadata';

export const metadata = pageMetadata('/safaris', "/figma/hero-eddd2038ad.webp");

export default async function Page({ searchParams }: {
  searchParams: Promise<{ type?: string | string[]; destination?: string | string[] }>;
}) {
  const [{ type, destination }, trips] = await Promise.all([searchParams, getItineraryCards()]);
  return <main id="main" className="stage safaris"><Content key={JSON.stringify([type, destination])}
    trips={trips}
    type={typeof type === 'string' ? type : undefined}
    destination={typeof destination === 'string' ? destination : undefined}
  /></main>;
}
