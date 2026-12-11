export const name = 'Ekarua Wild Safaris';
export const siteUrl = new URL(process.env.SITE_URL || 'https://www.ekaruawildsafaris.com');
if (siteUrl.hostname === 'ekaruawildsafaris.com') siteUrl.hostname = 'www.ekaruawildsafaris.com';
export const email = 'info@ekaruawildsafaris.com';
export const phone = '+255741431612';
export const guideExperienceYears = '7 to 15';
export const whatsappNumber = phone.replace(/\D/g, '');
export const whatsappUrl = `https://wa.me/${whatsappNumber}`;
export const whatsappMessage = "Hello Ekarua Wild Safaris! I'd like help planning a trip to Tanzania.";
export const plannerPath = '/plan-your-trip';
export const communityPath = '/community';
export const tripPath = '/safaris/7-days-private-northern-serengeti-migration-safari';

export const pages = [
  { path: '/', title: 'Private Tanzania Safari Tours', description: 'Explore Tanzania wildlife safaris, the Serengeti Great Migration, mountain climbs and Zanzibar beach escapes with Ekarua Wild Safaris.' },
  { path: '/safaris', title: 'Tanzania Safari Itineraries', description: 'Browse private Tanzania itineraries for wildlife safaris, Great Migration trips, Kilimanjaro climbs and beach escapes.' },
  { path: tripPath, title: 'Private Northern Serengeti Migration Safari', description: 'Follow wildlife movements in the northern Serengeti on a seven-day private route through Tarangire, Ngorongoro Crater and Lake Manyara.' },
  { path: '/reviews', title: 'Guest Reviews', description: 'Read guest stories about Tanzania wildlife safaris, mountain climbs, honeymoons and Zanzibar trips.' },
  { path: '/about', title: 'About Our Tanzania Safari Company', description: 'Meet the Arusha-based team behind private Tanzania safaris, Kilimanjaro and Mount Meru climbs, and Zanzibar escapes.' },
  { path: communityPath, title: 'Return to the Community', description: 'Learn how Ekarua Wild Safaris supports essential medicines, shaded learning spaces, and school meals in rural Tanzania.' },
  { path: '/climbing', title: 'Climb Kilimanjaro and Mount Meru', description: 'Compare Kilimanjaro trekking routes and explore Mount Meru climbs, preparation and the best times to go.' },
  { path: '/zanzibar', title: 'Zanzibar Beach Holidays', description: 'Explore Zanzibar beach holidays, Stone Town, island experiences and ways to combine a beach stay with a Tanzania safari.' },
  { path: '/terms-conditions', title: 'Terms & Conditions', description: 'Read Ekarua Wild Safaris booking terms, including deposits, payments, changes, cancellations and travel insurance.' },
  { path: plannerPath, title: 'Plan Your Tanzania Trip', description: 'Build a Tanzania safari, Kilimanjaro climb or Zanzibar trip and send your preferences to the Ekarua travel team.' },
  { path: '/privacy', title: 'Privacy', description: 'Contact Ekarua Wild Safaris with questions or requests about your personal information.' },
] as const;
