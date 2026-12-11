export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const sanityApiVersion = '2025-02-19';

if (process.env.VERCEL_ENV === 'production' && !sanityProjectId) {
  throw new Error('Set NEXT_PUBLIC_SANITY_PROJECT_ID for the production itinerary catalog.');
}
