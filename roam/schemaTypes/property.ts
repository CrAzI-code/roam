import {defineArrayMember, defineField, defineType} from 'sanity'
import {HomeIcon} from '@sanity/icons/Home'

const propertyTypes = [
  {title: 'Cabin', value: 'cabin'},
  {title: 'Beach stay', value: 'beach'},
  {title: 'City stay', value: 'city'},
  {title: 'Villa', value: 'villa'},
]

export const property = defineType({
  name: 'property',
  type: 'document',
  title: 'Stay',
  icon: HomeIcon,
  initialValue: {isDemo: false, currency: 'USD'},
  groups: [
    {name: 'overview', title: 'Overview', default: true},
    {name: 'stayDetails', title: 'Stay details'},
    {name: 'location', title: 'Location'},
    {name: 'availability', title: 'Availability and rates'},
    {name: 'relationships', title: 'Host and policies'},
    {name: 'internal', title: 'Internal'},
  ],
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      group: 'overview',
      validation: (rule) => rule.required().max(100),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'overview',
      options: {source: 'name', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'propertyType',
      type: 'string',
      group: 'overview',
      options: {list: propertyTypes, layout: 'radio'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      type: 'string',
      group: 'overview',
      validation: (rule) => rule.max(120),
    }),
    defineField({
      name: 'description',
      type: 'text',
      group: 'overview',
      rows: 8,
      validation: (rule) => rule.required().min(80).max(1200),
    }),
    defineField({
      name: 'surroundingsDescription',
      type: 'text',
      group: 'overview',
      rows: 5,
      description: 'Property-local setting and nearby experience details used for semantic matching.',
      validation: (rule) => rule.max(800),
    }),
    defineField({
      name: 'gallery',
      type: 'array',
      group: 'stayDetails',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({name: 'altText', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'caption', type: 'string'}),
          ],
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'maxGuests',
      type: 'number',
      group: 'stayDetails',
      validation: (rule) => rule.required().integer().min(1).max(30),
    }),
    defineField({
      name: 'bedrooms',
      type: 'number',
      group: 'stayDetails',
      validation: (rule) => rule.required().integer().min(0).max(20),
    }),
    defineField({
      name: 'beds',
      type: 'number',
      group: 'stayDetails',
      validation: (rule) => rule.required().integer().min(1).max(40),
    }),
    defineField({
      name: 'bathrooms',
      type: 'number',
      group: 'stayDetails',
      validation: (rule) => rule.required().min(0.5).max(20),
    }),
    defineField({
      name: 'petFriendly',
      type: 'boolean',
      group: 'stayDetails',
      initialValue: false,
    }),
    defineField({
      name: 'amenities',
      type: 'array',
      group: 'stayDetails',
      of: [defineArrayMember({type: 'propertyAmenity'})],
    }),
    defineField({
      name: 'rating',
      type: 'number',
      group: 'stayDetails',
      validation: (rule) => rule.min(0).max(5),
    }),
    defineField({
      name: 'reviewCount',
      type: 'number',
      group: 'stayDetails',
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: 'location',
      type: 'stayLocation',
      group: 'location',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'nightlyRate',
      type: 'number',
      group: 'availability',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'currency',
      type: 'string',
      group: 'availability',
      options: {list: [{title: 'US dollar', value: 'USD'}]},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'minimumNights',
      type: 'number',
      group: 'availability',
      initialValue: 1,
      validation: (rule) => rule.integer().min(1).max(60),
    }),
    defineField({
      name: 'checkInTime',
      type: 'string',
      group: 'availability',
      description: 'Local property time, formatted as HH:MM.',
    }),
    defineField({
      name: 'checkOutTime',
      type: 'string',
      group: 'availability',
      description: 'Local property time, formatted as HH:MM.',
    }),
    defineField({
      name: 'availabilityBlocks',
      type: 'array',
      group: 'availability',
      of: [defineArrayMember({type: 'blockedDateRange'})],
    }),
    defineField({
      name: 'seasonalRates',
      type: 'array',
      group: 'availability',
      of: [defineArrayMember({type: 'seasonalRate'})],
    }),
    defineField({
      name: 'host',
      type: 'reference',
      group: 'relationships',
      to: [{type: 'host'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'policies',
      type: 'array',
      group: 'relationships',
      of: [defineArrayMember({type: 'reference', to: [{type: 'stayPolicy'}]})],
    }),
    defineField({
      name: 'seedKey',
      type: 'string',
      group: 'internal',
      readOnly: true,
    }),
    defineField({
      name: 'isDemo',
      type: 'boolean',
      group: 'internal',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'location.city',
      media: 'gallery.0',
    },
  },
})
