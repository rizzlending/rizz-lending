import {defineArrayMember, defineField} from 'sanity'
import {LinkedTextField, LinkedTextInput} from '../components/LinkedTextInput'
import {linkAnnotation} from './linkAnnotation'

function linkedTextMember() {
  return defineArrayMember({
    type: 'block',
    styles: [{title: 'Normal', value: 'normal'}],
    lists: [],
    marks: {
      decorators: [],
      annotations: [linkAnnotation()],
    },
  })
}

// Paragraphs plus a link annotation. Accepts a legacy string so existing
// copy stays editable in Studio until an editor converts that field.
export function linkedTextField({name, description, group}) {
  return defineField({
    name,
    type: 'array',
    description,
    ...(group ? {group} : {}),
    of: [linkedTextMember()],
    components: {
      field: LinkedTextField,
      input: LinkedTextInput,
    },
    validation: (rule) =>
      rule.custom((value) => {
        if (value == null || typeof value === 'string' || Array.isArray(value)) return true
        return 'Enter text'
      }),
  })
}
