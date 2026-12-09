import {defineArrayMember, defineField, defineType} from 'sanity'
import {StarIcon} from '@sanity/icons/Star'
import {linkedTextField} from '../linkedText'
import {proseField} from '../proseText'

export const highlightsBlockType = defineType({
  name: 'highlightsBlock',
  title: 'Highlights',
  type: 'object',
  icon: StarIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'items', title: 'Items'},
  ],
  fields: [
    defineField({
      name: 'eyebrow',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'heading',
      type: 'string',
      group: 'content',
    }),
    linkedTextField({
      name: 'description',
      group: 'content',
      description:
        'Paragraphs, with optional links to a page, a blog post, or a URL. Plain text already here stays editable. Convert it when you want to add a link.',
    }),
    proseField(
      'body',
      'Body',
      'Optional. When this is set, the site shows it instead of Description. Leave it empty to use Description.',
      'content',
    ),
    defineField({
      name: 'items',
      type: 'array',
      group: 'items',
      validation: (rule) => rule.max(4),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'item',
          fields: [
            defineField({name: 'heading', type: 'string'}),
            defineField({name: 'description', type: 'text'}),
          ],
          preview: {
            select: {title: 'heading'},
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {heading: 'heading'},
    prepare({heading}) {
      return {title: heading || 'Untitled', subtitle: 'Highlights Block'}
    },
  },
})
