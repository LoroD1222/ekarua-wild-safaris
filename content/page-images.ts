const vehicle = { url: '/figma/ekarua-home-safari-vehicle.webp', alt: 'Lions beside an Ekarua safari vehicle on the open plains' };
const team = { url: '/figma/hero-028312e08d.webp', alt: 'Travelers and guides standing beside an Ekarua safari vehicle' };

export const pageImages = {
  '/': vehicle,
  '/safaris': { url: '/figma/hero-eddd2038ad.webp', alt: 'An elephant beneath an acacia tree on the Tanzanian savanna' },
  '/climbing': { url: '/figma/card-destination-kilimanjaro-33a654e97b.webp', alt: 'Mount Kilimanjaro above the grassland' },
  '/zanzibar': { url: '/figma/card-destination-zanzibar-79f83192b0.webp', alt: 'The beach and coastline on Zanzibar' },
  '/reviews': { url: '/figma/hero-da866be338.webp', alt: 'Safari travelers posing together with wildlife in the distance' },
  '/community': { url: '/community/community-gathering.webp', alt: 'Children and adults gathered in a Tanzanian schoolyard' },
  '/about': team,
  '/privacy': team,
  '/terms-conditions': team,
  '/plan-your-trip': vehicle,
} as const;
