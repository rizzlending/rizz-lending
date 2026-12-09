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

// Paragraphs plus a link annotation. Existing copy is still a plain string.
// rule.skip() drops the built-in Array type check, which custom() does not
// replace, so those strings can be published. Portable Text still validates.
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
      rule.skip().custom((value) => {
        if (value == null || typeof value === 'string' || Array.isArray(value)) return true
        return 'Enter text'
      }),
  })
}
