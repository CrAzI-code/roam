import {defineArrayMember, defineField, defineType} from 'sanity'
import {UserIcon} from '@sanity/icons/User'

export const host = defineType({
  name: 'host',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({name: 'displayName', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'displayName', maxLength: 80},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'seedKey', type: 'string', readOnly: true}),
    defineField({name: 'isDemo', type: 'boolean', initialValue: false}),
    defineField({name: 'shortBio', type: 'text', rows: 4, validation: (rule) => rule.required()}),
    defineField({
      name: 'profileImage',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'altText', type: 'string'})],
    }),
    defineField({
      name: 'responseTimeHours',
      type: 'number',
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: 'languages',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'contactMethod',
      type: 'string',
      options: {
        list: [
          {title: 'In-app message', value: 'inAppMessage'},
          {title: 'Through Roam support', value: 'roamSupport'},
        ],
        layout: 'radio',
      },
      initialValue: 'inAppMessage',
    }),
  ],
  preview: {
    select: {title: 'displayName', media: 'profileImage'},
  },
})
