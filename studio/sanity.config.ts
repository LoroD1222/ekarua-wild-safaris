import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schema/itinerary';

export default defineConfig({
  name: 'ekarua',
  title: 'Ekarua Wild Safaris',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool({
    structure: S => S.list().title('Ekarua Wild Safaris').items([
      S.documentTypeListItem('itinerary').title('Itineraries'),
      S.documentTypeListItem('accommodation').title('Accommodations'),
    ]),
  })],
  schema: { types: schemaTypes },
});
