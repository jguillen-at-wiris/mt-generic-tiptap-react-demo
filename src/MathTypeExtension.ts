import { Node, mergeAttributes } from '@tiptap/core'

export const MathType = Node.create({
  name: 'mathtype',
  group: 'inline',
  inline: true,
  atom: true,

  addAttributes() {
    return {
      src: {
        default: null,
      },
      alt: {
        default: null,
      },
      class: {
        default: 'Wirisformula',
      },
      'data-mathml': {
        default: null,
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'img[class~="Wirisformula"]',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ['img', mergeAttributes(HTMLAttributes)]
  },
})
