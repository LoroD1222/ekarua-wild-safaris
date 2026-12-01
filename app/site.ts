export const name = 'Ekarua Wild Safaris';
export const siteUrl = new URL(process.env.SITE_URL || 'https://ekaruawildsafaris.com');
export const email = 'info@ekaruawildsafaris.com';
export const phone = '+255741431612';
export const tripPath = '/safaris/wildebeest-migration-mara-river-crossing';

export const pages = [
  { path: '/', title: 'Private Tanzania Safari Tours', description: 'Explore Tanzania wildlife safaris, the Serengeti Great Migration, mountain climbs and Zanzibar beach escapes with Ekarua Wild Safaris.' },
  { path: '/safaris', title: 'Tanzania Safari Itineraries', description: 'Browse private Tanzania itineraries for wildlife safaris, Great Migration trips, Kilimanjaro climbs and beach escapes.' },
  { path: tripPath, title: '7-Day Wildebeest Migration Safari at the Mara River', description: 'Follow the Great Migration through the northern Serengeti on a seven-day private itinerary centered on the Mara River crossing.' },
  { path: '/reviews', title: 'Ekarua Wild Safaris Guest Reviews', description: 'Read guest stories about Tanzania wildlife safaris, mountain climbs, honeymoons and Zanzibar trips.' },
  { path: '/about', title: 'About Our Tanzania Safari Company', description: 'Meet the Arusha-based team behind private Tanzania safaris, Kilimanjaro and Mount Meru climbs, and Zanzibar escapes.' },
  { path: '/climbing', title: 'Climb Kilimanjaro and Mount Meru', description: 'Compare Kilimanjaro trekking routes and explore Mount Meru climbs, preparation and the best times to go.' },
  { path: '/zanzibar', title: 'Zanzibar Beach Holidays', description: 'Explore Zanzibar beach holidays, Stone Town, island experiences and ways to combine a beach stay with a Tanzania safari.' },
] as const;
