import {defineArrayMember, defineField, defineType} from 'sanity'
import {MarkerIcon} from '@sanity/icons/Marker'
import {TagIcon} from '@sanity/icons/Tag'

export const amenityCodes = [
  {title: 'Air conditioning', value: 'airConditioning'},
  {title: 'Beach access', value: 'beachAccess'},
  {title: 'Bay view', value: 'bayView'},
  {title: 'Bikes', value: 'bikes'},
  {title: 'Desert view', value: 'desertView'},
  {title: 'Fire pit', value: 'firePit'},
  {title: 'Fireplace', value: 'fireplace'},
  {title: 'Forest view', value: 'forestView'},
  {title: 'Free parking', value: 'freeParking'},
  {title: 'Garden', value: 'garden'},
  {title: 'Hiking trails', value: 'hikingTrails'},
  {title: 'Hot tub', value: 'hotTub'},
  {title: 'Kitchen', value: 'kitchen'},
  {title: 'Lake access', value: 'lakeAccess'},
  {title: 'Mountain view', value: 'mountainView'},
  {title: 'Outdoor dining', value: 'outdoorDining'},
  {title: 'Ocean view', value: 'oceanView'},
  {title: 'Outdoor shower', value: 'outdoorShower'},
  {title: 'Private patio', value: 'privatePatio'},
  {title: 'Pool', value: 'pool'},
  {title: 'River view', value: 'riverView'},
  {title: 'Ski access', value: 'skiAccess'},
  {title: 'Subway nearby', value: 'subwayAccess'},
  {title: 'Washer and dryer', value: 'washerDryer'},
  {title: 'Walkable neighborhood', value: 'walkableArea'},
  {title: 'Workspace', value: 'workspace'},
  {title: 'Wi-Fi', value: 'wifi'},
] as const

const amenityGroups = [
  {title: 'Comfort', value: 'comfort'},
  {title: 'Outdoor', value: 'outdoor'},
  {title: 'Location', value: 'location'},
  {title: 'Work', value: 'work'},
  {title: 'Essentials', value: 'essentials'},
]

const nearbyPlaceTypes = [
  {title: 'Food and drink', value: 'foodAndDrink'},
  {title: 'Outdoors', value: 'outdoors'},
  {title: 'Transit', value: 'transit'},
  {title: 'Attraction', value: 'attraction'},
  {title: 'Beach', value: 'beach'},
]

export const stayLocation = defineType({
  name: 'stayLocation',
  type: 'object',
  icon: MarkerIcon,
  fields: [
    defineField({name: 'city', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'region', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'country',
      type: 'string',
      initialValue: 'United States',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'neighborhood', type: 'string'}),
    defineField({name: 'coordinates', type: 'geopoint'}),
    defineField({
      name: 'nearbyPlaces',
      type: 'array',
      of: [defineArrayMember({type: 'nearbyPlace'})],
    }),
  ],
})

export const nearbyPlace = defineType({
  name: 'nearbyPlace',
  type: 'object',
  icon: MarkerIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'placeType',
      type: 'string',
      options: {list: nearbyPlaceTypes},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'distanceMiles', type: 'number', validation: (rule) => rule.min(0)}),
  ],
})

export const propertyAmenity = defineType({
  name: 'propertyAmenity',
  type: 'object',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'code',
      type: 'string',
      options: {list: [...amenityCodes]},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'label', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'group',
      type: 'string',
      options: {list: amenityGroups},
      validation: (rule) => rule.required(),
    }),
  ],
})

export const blockedDateRange = defineType({
  name: 'blockedDateRange',
  type: 'object',
  icon: MarkerIcon,
  fields: [
    defineField({name: 'startDate', type: 'date', validation: (rule) => rule.required()}),
    defineField({name: 'endDate', type: 'date', validation: (rule) => rule.required()}),
    defineField({name: 'label', type: 'string'}),
  ],
})

export const seasonalRate = defineType({
  name: 'seasonalRate',
  type: 'object',
  icon: TagIcon,
  fields: [
    defineField({name: 'startDate', type: 'date', validation: (rule) => rule.required()}),
    defineField({name: 'endDate', type: 'date', validation: (rule) => rule.required()}),
    defineField({
      name: 'nightlyRate',
      type: 'number',
      validation: (rule) => rule.required().min(1),
    }),
  ],
})
