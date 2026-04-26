import type { LessonLanguage, PracticeCode } from '../../entities/lesson/model/lesson'

export type PracticeSeed = {
  id: number
  language: LessonLanguage
  code: string
}

export type PreviewMessage = {
  source: 'interactive-learning-preview'
  runId: number
  type: 'console' | 'ready'
  level?: 'log' | 'warn' | 'error'
  message?: string
}

export function formatSnippet(code: string) {
  const trimmedLines = code
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/\s+$/g, ''))
    .join('\n')
    .trim()

  return trimmedLines ? `${trimmedLines}\n` : ''
}

export function mergePracticeSeed(current: PracticeCode, seed: PracticeSeed): PracticeCode {
  return {
    ...current,
    [seed.language]: seed.code,
  }
}

export function buildPreviewDocument(code: PracticeCode, runId: number) {
  return `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      body {
        margin: 0;
        padding: 24px;
      }

      ${escapeStyleTag(code.css)}
    </style>
  </head>
  <body>
    ${escapeScript(code.html)}
    <script>
      (function () {
        const source = 'interactive-learning-preview'
        const runId = ${runId}

        function serializeValue(value) {
          if (typeof value === 'string') {
            return value
          }

          try {
            return JSON.stringify(value)
          } catch {
            return String(value)
          }
        }

        function post(type, payload) {
          window.parent.postMessage({ source, runId, type, ...payload }, '*')
        }

        ;['log', 'warn', 'error'].forEach((level) => {
          const original = console[level]
          console[level] = function (...args) {
            post('console', {
              level,
              message: args.map(serializeValue).join(' '),
            })
            original.apply(console, args)
          }
        })

        window.addEventListener('error', (event) => {
          post('console', {
            level: 'error',
            message: event.message,
          })
        })

        window.addEventListener('unhandledrejection', (event) => {
          post('console', {
            level: 'error',
            message: serializeValue(event.reason),
          })
        })

        window.addEventListener('DOMContentLoaded', () => {
          post('ready', {})
        })
      })()
    </script>
    <script>
      ${escapeScript(code.javascript)}
    </script>
  </body>
</html>`
}

function escapeScript(code: string) {
  return code.replace(/<\/script/gi, '<\\/script')
}

function escapeStyleTag(code: string) {
  return code.replace(/<\/style/gi, '<\\/style')
}
