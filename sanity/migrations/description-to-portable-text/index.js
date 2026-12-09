import {at, defineMigration, set} from 'sanity/migrate'
import {plainTextToBlocks} from '../../lib/plainTextToBlocks'

// Converts legacy string descriptions to paragraphs so the link editor opens
// directly. Does not change wording, and does not touch `body`, `bio`, or
// `richDescription` (those still win on the site when they are set).
//
// Not run against production in this change. From the `sanity/` directory:
//
//   npx sanity dataset export production backup.tar.gz
//   npx sanity migrations run description-to-portable-text
//   npx sanity migrations run description-to-portable-text --no-dry-run
//
// The first migrations command is a dry run. Review it before --no-dry-run.
// Run it when those pages are not being edited. It updates published
// documents and drafts. Editors can also convert a single field in Studio
// with "Convert to add links" and skip this script.

function descriptionPatches(doc) {
  const builder = doc.pageBuilder
  if (!Array.isArray(builder)) return []
  const patches = []

  for (const block of builder) {
    if (!block || typeof block !== 'object' || !block._key) continue
    const blockPath = ['pageBuilder', {_key: block._key}]

    if (
      (block._type === 'highlightsBlock' || block._type === 'leadershipStoryBlock') &&
      typeof block.description === 'string' &&
      block.description.trim()
    ) {
      patches.push(at([...blockPath, 'description'], set(plainTextToBlocks(block.description))))
    }

    if (block._type === 'iconCardsBlock' && Array.isArray(block.cards)) {
      for (const card of block.cards) {
        if (!card?._key || typeof card.description !== 'string' || !card.description.trim())
          continue
        patches.push(
          at(
            [...blockPath, 'cards', {_key: card._key}, 'description'],
            set(plainTextToBlocks(card.description)),
          ),
        )
      }
    }
  }

  return patches
}

export default defineMigration({
  title:
    'Convert highlights, leadership-story, and icon-card descriptions from plain text to paragraphs',
  documentTypes: ['page'],
  migrate: {
    document(doc) {
      const patches = descriptionPatches(doc)
      if (!patches.length) return undefined
      return patches
    },
  },
})
