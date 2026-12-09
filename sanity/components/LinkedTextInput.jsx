import {useCallback} from 'react'
import {Button, Stack, Text, TextArea} from '@sanity/ui'
import {set} from 'sanity'
import {plainTextToBlocks} from '../lib/plainTextToBlocks'

// Legacy values are still strings. The array schema flags that as a type error
// even though the site renders the string. Hide that notice so the field stays
// editable, and convert one field when an editor wants links.
export function LinkedTextField(props) {
  if (typeof props.value !== 'string') return props.renderDefault(props)
  return props.renderDefault({...props, validation: []})
}

export function LinkedTextInput(props) {
  const {value, onChange, readOnly, elementProps, renderDefault} = props

  const handleChange = useCallback(
    (event) => {
      onChange(set(event.currentTarget.value))
    },
    [onChange],
  )

  const convert = useCallback(() => {
    if (typeof value !== 'string' || !value.trim()) return
    onChange(set(plainTextToBlocks(value)))
  }, [onChange, value])

  if (typeof value !== 'string') return renderDefault(props)

  const rows = Math.min(14, Math.max(3, value.split('\n').length + 1))

  return (
    <Stack space={3}>
      <TextArea
        {...elementProps}
        value={value}
        rows={rows}
        readOnly={readOnly}
        onChange={handleChange}
      />
      <Text size={1} muted>
        Plain text, shown on the site as it is today. Convert it to add an inline link. The wording
        stays the same.
      </Text>
      <Button
        text="Convert to add links"
        mode="ghost"
        tone="primary"
        disabled={readOnly || !value.trim()}
        onClick={convert}
      />
    </Stack>
  )
}
