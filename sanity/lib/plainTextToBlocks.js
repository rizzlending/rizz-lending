// Blank-line split matches paragraphs() in src/components/blocks/highlightsBlock.js.
// Single newlines stay inside the paragraph so pre-line rendering is unchanged.

function blockKey() {
  const bytes = new Uint8Array(12)
  if (globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes)
  } else {
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = Math.floor(Math.random() * 256)
    }
  }
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export function plainTextToBlocks(text) {
  if (typeof text !== 'string') return []
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => ({
      _type: 'block',
      _key: blockKey(),
      style: 'normal',
      markDefs: [],
      children: [
        {
          _type: 'span',
          _key: blockKey(),
          text: part,
          marks: [],
        },
      ],
    }))
}
