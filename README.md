# TipTap + MathType Integration Demo

A demonstration of integrating MathType Generic with TipTap editor in a React + TypeScript application.

## Features

- ✨ TipTap rich text editor with basic formatting
- 🧮 MathType Generic integration for mathematical formulas
- ⚛️ React 19 + TypeScript
- 🎨 Clean, minimal UI

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

## How to Integrate MathType with TipTap

This demo shows the complete integration of MathType Generic with TipTap in React. Follow these steps to achieve the same integration in your project:

### 1. Install Dependencies

```bash
npm install @tiptap/react @tiptap/starter-kit @tiptap/core
```

### 2. Add MathType Scripts to HTML

Add the MathType scripts to your `index.html` file in the `<head>` section:

```html
<!-- MathType integration script -->
<script src="https://www.wiris.net/demo/plugins/generic/wirisplugin-generic.js"></script>
<!-- MathType display engine script -->
<script src="https://www.wiris.net/demo/plugins/app/WIRISplugins.js?viewer=image"></script>
```

### 3. Create a Custom TipTap Extension for MathType

Create a file `src/MathTypeExtension.ts`:

```typescript
import { Node, mergeAttributes } from '@tiptap/core'

export const MathType = Node.create({
  name: 'mathtype',
  group: 'inline',
  inline: true,
  atom: true,

  addAttributes() {
    return {
      src: { default: null },
      alt: { default: null },
      class: { default: 'Wirisformula' },
      'data-mathml': { default: null },
    }
  },

  parseHTML() {
    return [{ tag: 'img[class~="Wirisformula"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['img', mergeAttributes(HTMLAttributes)]
  },
})
```

**Key points:**
- The extension is defined as `inline` and `atom` (atomic) so TipTap treats MathType formulas as indivisible units
- It recognizes images with the `Wirisformula` class that MathType generates
- This prevents TipTap from interfering with MathType's DOM manipulation

### 4. Set Up TypeScript Types

Add Window interface declaration in your component file:

```typescript
declare global {
  interface Window {
    wrs_int_init: (editableArea: HTMLElement, toolbarElement: HTMLElement) => void
  }
}
```

### 5. Configure the Editor Component

```typescript
import { useEditor, EditorContent } from '@tiptap/react'
import { useRef, useEffect } from 'react'
import StarterKit from '@tiptap/starter-kit'
import { MathType } from './MathTypeExtension'

function App() {
  const toolbarRef = useRef<HTMLDivElement>(null)
  const initializedRef = useRef(false)

  const editor = useEditor({
    extensions: [StarterKit, MathType],
    content: '<p>Your initial content</p>',
  })

  useEffect(() => {
    const editableArea = editor?.view.dom
    
    if (editableArea && toolbarRef.current && !initializedRef.current) {
      initializedRef.current = true
      window.wrs_int_init(editableArea, toolbarRef.current)
    }
  }, [editor])

  if (!editor) return null

  return (
    <div>
      <div className="toolbar" ref={toolbarRef}>
        {/* Your toolbar buttons */}
      </div>
      <EditorContent editor={editor} />
    </div>
  )
}
```

**Important details:**
- Use `editor?.view.dom` to get the actual contenteditable div that TipTap creates (this is the official TipTap API)
- Initialize MathType with `window.wrs_int_init()` after the editor is mounted
- Use `initializedRef` to prevent double initialization in React StrictMode
- Pass the TipTap editable area and toolbar element to MathType

### 6. Add Styling

```css
/* Make MathType icon square and match toolbar buttons */
.toolbar > img {
  display: block;
  width: 2rem;
  height: 2rem;
  object-fit: contain;
  padding: 0.25rem;
  background: white;
  border: 1px solid #D1D5DB;
  border-radius: 0.25rem;
  cursor: pointer;
  transition: all 0.15s;
}

.toolbar > img:hover {
  background: #E5E7EB;
}

/* Align MathType formulas with inline text */
.tiptap img.Wirisformula {
  vertical-align: middle;
  display: inline;
}
```

## Approach explanation

The key to making MathType work with TipTap is the custom extension that treats MathType formulas as atomic nodes:

1. **Atomic Nodes**: By defining the extension as `atom: true`, TipTap won't try to modify the internal structure of MathType formulas
2. **Class Recognition**: The extension recognizes `img.Wirisformula` elements that MathType inserts
3. **Direct DOM Access**: MathType initializes on the actual ProseMirror contenteditable div, not a wrapper
4. **React Integration**: Using refs and useEffect ensures proper initialization timing

## Common Issues & Solutions

### Issue: Formulas disappear after insertion
**Solution**: Make sure you've created the MathType extension and added it to your editor's extensions array.

### Issue: MathType button appears stretched
**Solution**: Add the CSS for `.toolbar > img` to make the icon square with proper dimensions.

### Issue: useEffect runs twice
**Solution**: Use `initializedRef` to track initialization state and prevent double-initialization in StrictMode.

### Issue: Formulas are misaligned with text
**Solution**: Add `vertical-align: middle` to `.tiptap img.Wirisformula`.

## Project Structure

```
src/
├── App.tsx              # Main component with editor
├── App.css              # Styling
├── MathTypeExtension.ts # Custom TipTap extension for MathType
└── main.tsx            # App entry point
```

## Technologies

- [TipTap](https://tiptap.dev/) - Headless rich text editor
- [MathType Generic](https://docs.wiris.com/mathtype/en/mathtype-integrations/mathtype-web-interface-features/integrating-mathtype-generic.html) - Mathematical formula editor
- [React](https://react.dev/) - UI framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vite](https://vitejs.dev/) - Build tool

## License

MIT
