import {defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'

export const stayPolicy = defineType({
  name: 'stayPolicy',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title', maxLength: 80},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'seedKey', type: 'string', readOnly: true}),
    defineField({name: 'isDemo', type: 'boolean', initialValue: false}),
    defineField({
      name: 'kind',
      type: 'string',
      options: {
        list: [
          {title: 'House rules', value: 'houseRules'},
          {title: 'Pet rules', value: 'petRules'},
          {title: 'Arrival and departure', value: 'arrival'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      type: 'text',
      rows: 8,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'kind'},
  },
})
