import {defineField} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'

// Shared inline link: a page, a blog post, or a URL (site path or https).
export function linkAnnotation() {
  return {
    name: 'link',
    type: 'object',
    title: 'Link',
    icon: LinkIcon,
    fields: [
      defineField({
        name: 'linkType',
        title: 'Link type',
        type: 'string',
        options: {
          list: [
            {title: 'Page', value: 'page'},
            {title: 'Blog post', value: 'post'},
            {title: 'URL', value: 'external'},
          ],
          layout: 'radio',
        },
        initialValue: 'external',
      }),
      defineField({
        name: 'page',
        title: 'Page',
        type: 'reference',
        to: [{type: 'page'}],
        hidden: ({parent}) => parent?.linkType !== 'page',
        validation: (rule) =>
          rule.custom((value, context) => {
            if (context.parent?.linkType === 'page' && !value) return 'Choose a page'
            return true
          }),
      }),
      defineField({
        name: 'post',
        title: 'Blog post',
        type: 'reference',
        to: [{type: 'post'}],
        hidden: ({parent}) => parent?.linkType !== 'post',
        validation: (rule) =>
          rule.custom((value, context) => {
            if (context.parent?.linkType === 'post' && !value) return 'Choose a blog post'
            return true
          }),
      }),
      defineField({
        name: 'href',
        title: 'URL',
        type: 'string',
        description: 'A site path (/lease-buyout, /blog/your-post) or a full https URL.',
        hidden: ({parent}) => parent?.linkType !== 'external',
        validation: (rule) =>
          rule.custom((value, context) => {
            if (context.parent?.linkType === 'external' && !value) return 'Add a URL'
            return true
          }),
      }),
    ],
  }
}
