import CodeMirror from '@uiw/react-codemirror'
import { useEffect, useState } from 'react'
import type { Extension } from '@codemirror/state'
import type { LessonLanguage } from '../../entities/lesson/model/lesson'

type PracticeCodeEditorProps = {
  language: LessonLanguage
  value: string
  onChange: (value: string) => void
}

export function PracticeCodeEditor({ language, value, onChange }: PracticeCodeEditorProps) {
  const [extensions, setExtensions] = useState<Extension[]>([])

  useEffect(() => {
    let cancelled = false

    async function loadLanguageExtension() {
      const extension = await getEditorExtension(language)

      if (!cancelled) {
        setExtensions([extension])
      }
    }

    void loadLanguageExtension()

    return () => {
      cancelled = true
    }
  }, [language])

  return (
    <CodeMirror
      value={value}
      height="100%"
      theme="dark"
      basicSetup={{
        foldGutter: false,
        highlightActiveLineGutter: false,
      }}
      extensions={extensions}
      onChange={onChange}
    />
  )
}

async function getEditorExtension(language: LessonLanguage) {
  switch (language) {
    case 'html': {
      const module = await import('@codemirror/lang-html')
      return module.html()
    }
    case 'css': {
      const module = await import('@codemirror/lang-css')
      return module.css()
    }
    case 'javascript': {
      const module = await import('@codemirror/lang-javascript')
      return module.javascript()
    }
  }
}
