import {defineArrayMember, defineField} from 'sanity'
import {linkAnnotation} from './linkAnnotation'

// Portable Text with an internal page or blog-post reference, or a URL.
// Reused by the rich text block and by the optional fields on existing prose
// blocks. Description fields that need links use linkedText instead, so the
// plain-text values already stored there stay valid.
export const proseTextMember = defineArrayMember({
  type: 'block',
  styles: [
    {title: 'Normal', value: 'normal'},
    {title: 'H2', value: 'h2'},
    {title: 'H3', value: 'h3'},
  ],
  lists: [
    {title: 'Bullet', value: 'bullet'},
    {title: 'Numbered', value: 'number'},
  ],
  marks: {
    decorators: [
      {title: 'Strong', value: 'strong'},
      {title: 'Emphasis', value: 'em'},
    ],
    annotations: [linkAnnotation()],
  },
})

export function proseField(name, title, description, group) {
  return defineField({
    name,
    title,
    type: 'array',
    description,
    ...(group ? {group} : {}),
    of: [proseTextMember],
  })
}
