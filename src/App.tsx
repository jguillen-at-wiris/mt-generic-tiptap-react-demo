import { useEditor, EditorContent } from '@tiptap/react'
import { useRef, useEffect } from 'react'
import StarterKit from '@tiptap/starter-kit'
import { MathType } from './MathTypeExtension'
import './App.css'

// Extend the Window interface to include MathType's initialization function
declare global {
  interface Window {
    wrs_int_init: (editableArea: HTMLElement, toolbarElement: HTMLElement) => void
  }
}

function App() {
  // Ref to the toolbar div where MathType will inject its buttons
  const toolbarRef = useRef<HTMLDivElement>(null)
  
  // Track whether MathType has been initialized to prevent duplicate initialization
  // This is important because React StrictMode runs effects twice in development
  const initializedRef = useRef(false)

  // Initialize TipTap editor with StarterKit (basic formatting) and MathType extension
  const editor = useEditor({
    extensions: [
      StarterKit, // Provides bold, italic, lists, etc.
      MathType,   // Custom extension to recognize MathType formulas as atomic nodes
    ],
    content: '<p>TipTap + MathType + React Demo</p>',
  })

  useEffect(() => {
    // Get the actual contenteditable DOM element from TipTap's ProseMirror view
    // This is the element where users type and MathType will insert formulas
    const editableArea = editor?.view.dom
    
    // Only initialize MathType once all conditions are met:
    // 1. The editable area exists
    // 2. The toolbar ref is available
    // 3. We haven't already initialized (prevents double-init in StrictMode)
    if (editableArea && toolbarRef.current && !initializedRef.current) {
      // Initialize MathType with the editable area and toolbar
      // MathType will insert its button into the toolbar and handle formula insertion
      window.wrs_int_init(editableArea, toolbarRef.current)
      initializedRef.current = true
    }
  }, [editor]) // Re-run when editor instance changes

  // Don't render until the editor is ready
  if (!editor) return null

  return (
    <div className="app">
      <h1>TipTap + MathType + React</h1>
      <div className="editor-container">
        <div className="toolbar" ref={toolbarRef}>
          <button onClick={() => editor.chain().focus().toggleBold().run()}>
            Bold
          </button>
          <button onClick={() => editor.chain().focus().toggleItalic().run()}>
            Italic
          </button>
          <button onClick={() => editor.chain().focus().toggleBulletList().run()}>
            List
          </button>
        </div>
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

export default App
