import { defineArrayMember, defineField, defineType } from 'sanity';
import { itineraryCategories, itineraryMeals } from '../../content/itinerary-options';
import { highlightIcons } from '../../content/itinerary-highlights';

const categories = itineraryCategories.map(value => ({ title: value, value }));
const paragraph = defineArrayMember({ type: 'text', rows: 3 });

const itineraryPhoto = defineType({
  name: 'itineraryPhoto',
  title: 'Itinerary image',
  type: 'image',
  fields: [
    defineField({
      name: 'alt', title: 'Alt text', type: 'string',
      description: 'Describe what the image shows for visitors using a screen reader.',
      validation: rule => rule.required(),
    }),
  ],
});

const originalPhoto = defineType({
  name: 'originalItineraryPhoto',
  title: 'Imported image',
  type: 'object',
  fields: [
    defineField({ name: 'src', type: 'string', hidden: true, readOnly: true }),
    defineField({
      name: 'alt', title: 'Alt text', type: 'string',
      description: 'Describe the imported photo for visitors using a screen reader.',
      validation: rule => rule.required(),
    }),
    defineField({ name: 'position', type: 'string', hidden: true, readOnly: true }),
  ],
});

const accommodation = defineType({
  name: 'accommodation',
  title: 'Accommodation',
  type: 'document',
  fields: [
    defineField({ name: 'lodge', title: 'Accommodation name', type: 'string', validation: rule => rule.required() }),
    defineField({ name: 'area', title: 'Location', type: 'string' }),
    defineField({ name: 'description', type: 'text', rows: 3, validation: rule => rule.required() }),
    defineField({ name: 'photo', type: 'itineraryPhoto' }),
    defineField({ name: 'caption', title: 'Photo caption', type: 'string' }),
  ],
  preview: { select: { title: 'lodge', subtitle: 'area', media: 'photo' } },
});

const itineraryStage = defineType({
  name: 'itineraryStage',
  title: 'Itinerary day or stop',
  type: 'object',
  fields: [
    defineField({ name: 'label', title: 'Day label', type: 'string', description: 'For example, Day 2 or Morning.', validation: rule => rule.required() }),
    defineField({ name: 'name', title: 'Heading', type: 'string', validation: rule => rule.required() }),
    defineField({ name: 'place', title: 'Location', type: 'string' }),
    defineField({ name: 'paragraphs', title: 'Day plan', type: 'array', of: [paragraph], validation: rule => rule.required().min(1) }),
    defineField({ name: 'photo', type: 'itineraryPhoto' }),
    defineField({
      name: 'originalPhoto', type: 'originalItineraryPhoto',
      hidden: ({ parent }) => !parent?.originalPhoto?.src || Boolean(parent?.photo?.asset?._ref),
    }),
    defineField({ name: 'meals', type: 'array', of: [{ type: 'string' }], options: { list: [...itineraryMeals], layout: 'list' } }),
    defineField({ name: 'note', title: 'Good to know', type: 'text', rows: 2 }),
    defineField({ name: 'accommodationNote', title: 'Accommodation note', type: 'text', rows: 2, description: 'Use for a day trip, departure, or stay arrangements awaiting confirmation.' }),
    defineField({
      name: 'accommodation', title: 'Saved accommodation', type: 'reference', to: [{ type: 'accommodation' }],
      description: 'The selected accommodation supplies the overnight stay details for this day.',
    }),
    defineField({
      name: 'stay', title: 'Overnight stay', type: 'object',
      fields: [
        defineField({ name: 'lodge', title: 'Accommodation name', type: 'string', validation: rule => rule.required() }),
        defineField({ name: 'area', type: 'string' }),
        defineField({ name: 'description', title: 'Accommodation description', type: 'text', rows: 3, description: 'Explain the overnight stay. The description appears even when there is no photo.' }),
        defineField({ name: 'photo', type: 'itineraryPhoto' }),
        defineField({ name: 'caption', title: 'Photo caption', type: 'string' }),
        defineField({
          name: 'originalPhoto', type: 'originalItineraryPhoto',
          hidden: ({ parent }) => !parent?.originalPhoto?.src || Boolean(parent?.photo?.asset?._ref),
        }),
      ],
    }),
  ],
  preview: { select: { title: 'name', subtitle: 'label', media: 'photo' } },
});

const itineraryStop = defineType({
  name: 'itineraryStop',
  title: 'Map stop',
  type: 'object',
  fields: [
    defineField({ name: 'name', type: 'string', validation: rule => rule.required() }),
    defineField({ name: 'point', title: 'Map location', type: 'geopoint', validation: rule => rule.required() }),
    defineField({ name: 'dayLabel', title: 'Display label', type: 'string', description: 'For example, Days 3–5.', validation: rule => rule.required() }),
    defineField({
      name: 'targetDay', title: 'Day to open from the route list', type: 'number',
      description: 'Defaults to the first day listed below.',
      validation: rule => rule.integer().positive().custom((day, { parent }) => {
        const days = (parent as { days?: number[] } | undefined)?.days;
        return !day || !!days?.includes(day) || 'Choose a day listed below.';
      }),
    }),
    defineField({
      name: 'days', title: 'Itinerary day numbers', type: 'array', of: [{ type: 'number', validation: rule => rule.integer().positive() }],
      validation: rule => rule.required().min(1).unique().custom((days, { document }) => {
        const stages = document?.stages;
        return !days || !Array.isArray(stages) || days.every(day => typeof day === 'number' && day <= stages.length)
          || 'Each day must point to an existing itinerary entry.';
      }),
    }),
  ],
  preview: { select: { title: 'name', subtitle: 'dayLabel' } },
});

const itineraryHighlight = defineType({
  name: 'itineraryHighlight',
  title: 'Trip highlight',
  type: 'object',
  fields: [
    defineField({ name: 'label', title: 'Highlight', type: 'string', validation: rule => rule.required().max(72) }),
    defineField({
      name: 'icon', title: 'Icon', type: 'string', initialValue: 'place',
      options: { list: Object.entries(highlightIcons).map(([value, { title }]) => ({ title, value })) },
    }),
  ],
  preview: { select: { title: 'label' } },
});

const itinerary = defineType({
  name: 'itinerary',
  title: 'Itinerary',
  type: 'document',
  groups: [
    { name: 'overview', title: 'Overview', default: true },
    { name: 'program', title: 'Day by day' },
    { name: 'details', title: 'Included & excluded' },
  ],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'overview', validation: rule => rule.required() }),
    defineField({
      name: 'slug', title: 'Page URL', type: 'slug', group: 'overview',
      description: 'Imported URLs are locked so existing links and redirects keep working.',
      options: { source: 'title', maxLength: 96 },
      readOnly: ({ document }) => Boolean(document?.source),
      validation: rule => rule.required().custom(value =>
        !value?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current) || 'Use lowercase words separated by hyphens.'),
    }),
    defineField({ name: 'source', title: 'Legacy path', type: 'string', hidden: true, readOnly: true }),
    defineField({ name: 'catalogOrder', type: 'number', hidden: true, readOnly: true }),
    defineField({ name: 'category', type: 'string', group: 'overview', options: { list: categories }, validation: rule => rule.required() }),
    defineField({ name: 'alsoListedUnder', title: 'Also list under', type: 'array', group: 'overview', of: [{ type: 'string' }], options: { list: categories }, validation: rule => rule.unique() }),
    defineField({ name: 'destination', title: 'Destinations', type: 'array', group: 'overview', of: [{ type: 'string' }], validation: rule => rule.unique() }),
    defineField({ name: 'days', title: 'Duration in days', type: 'number', group: 'overview', validation: rule => rule.required().integer().positive() }),
    defineField({ name: 'price', title: 'Starting price per person (USD)', type: 'number', group: 'overview', description: 'Leave blank for “Price on request”.', validation: rule => rule.min(0) }),
    defineField({ name: 'summary', title: 'Short summary', type: 'text', rows: 2, group: 'overview', description: 'Used for search previews and the Mara River hero.' }),
    defineField({ name: 'overview', type: 'array', group: 'overview', of: [paragraph], validation: rule => rule.required().min(1) }),
    defineField({
      name: 'highlights', title: 'Trip highlights', type: 'array', group: 'overview', of: [{ type: 'itineraryHighlight' }],
      description: 'Add up to five highlights in display order. The site uses itinerary defaults when this list is empty.',
      validation: rule => rule.max(5),
    }),
    defineField({
      name: 'cover', title: 'Cover photo', type: 'itineraryPhoto', group: 'overview',
      description: 'Used on the itinerary page and in the safari catalog.',
      validation: rule => rule.custom((value, { document }) => {
        const image = value as { asset?: { _ref?: string } } | undefined;
        return Boolean(image?.asset?._ref || document?.hero) || 'Upload a cover photo.';
      }),
    }),
    defineField({ name: 'hero', title: 'Imported cover', type: 'string', hidden: true, readOnly: true }),
    defineField({
      name: 'coverAlt', title: 'Cover alt text', type: 'string', group: 'overview',
      description: 'Describe the imported cover photo for visitors using a screen reader. Leave blank to use its existing description.',
      hidden: ({ document }) => {
        const cover = document?.cover as { asset?: { _ref?: string } } | undefined;
        return !document?.hero || Boolean(cover?.asset?._ref);
      },
    }),
    defineField({
      name: 'stages', title: 'Day-by-day plan', type: 'array', group: 'program', of: [{ type: 'itineraryStage' }],
      validation: rule => rule.custom((stages, { document }) => {
        const slug = document?.slug as { current?: string } | undefined;
        return slug?.current !== 'wildebeest-migration-mara-river-crossing' || Boolean(stages?.length) || 'Add at least one itinerary day.';
      }),
    }),
    defineField({ name: 'routeStops', title: 'Route map stops', type: 'array', group: 'program', of: [{ type: 'itineraryStop' }] }),
    defineField({ name: 'included', title: 'Included in the price', type: 'array', group: 'details', of: [{ type: 'string' }] }),
    defineField({ name: 'excluded', title: 'Not included', type: 'array', group: 'details', of: [{ type: 'string' }] }),
  ],
  orderings: [{ title: 'Catalog order', name: 'catalogOrder', by: [{ field: 'catalogOrder', direction: 'asc' }, { field: 'title', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'category', media: 'cover' } },
});

export const schemaTypes = [itineraryPhoto, originalPhoto, accommodation, itineraryStage, itineraryStop, itineraryHighlight, itinerary];
