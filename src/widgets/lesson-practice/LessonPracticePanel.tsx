import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { Lesson, LessonLanguage, PracticeCode } from '../../entities/lesson/model/lesson'
import { lessonLanguageLabels } from '../../entities/lesson/model/lesson'
import { buildPreviewDocument, formatSnippet, mergePracticeSeed, type PracticeSeed, type PreviewMessage } from '../../shared/lib/playground'
import { loadFromStorage, saveToStorage } from '../../shared/lib/storage'

type LessonPracticePanelProps = {
  lesson: Lesson
  practiceSeed: PracticeSeed | null
}

type ConsoleEntry = {
  id: number
  level: 'log' | 'warn' | 'error'
  message: string
}

type PreviewViewport = 'desktop' | 'tablet' | 'mobile'
type RunState = 'idle' | 'running' | 'ready' | 'error'

const previewChannel = 'interactive-learning-preview'
const PracticeCodeEditor = lazy(() =>
  import('./PracticeCodeEditor').then((module) => ({
    default: module.PracticeCodeEditor,
  })),
)

export function LessonPracticePanel({ lesson, practiceSeed }: LessonPracticePanelProps) {
  const initialDrafts = resolveInitialDrafts(lesson.id, lesson.practice.starterCode, practiceSeed)
  const [activeLanguage, setActiveLanguage] = useState<LessonLanguage>(practiceSeed?.language ?? 'html')
  const [drafts, setDrafts] = useState<PracticeCode>(initialDrafts)
  const [previewDocument, setPreviewDocument] = useState(() => buildPreviewDocument(initialDrafts, 0))
  const [consoleEntries, setConsoleEntries] = useState<ConsoleEntry[]>([])
  const [runState, setRunState] = useState<RunState>('idle')
  const [autoRun, setAutoRun] = useState(false)
  const [isConsoleOpen, setIsConsoleOpen] = useState(true)
  const [previewViewport, setPreviewViewport] = useState<PreviewViewport>('desktop')
  const runIdRef = useRef(0)

  useEffect(() => {
    saveToStorage(getPracticeStorageKey(lesson.id), drafts)
  }, [drafts, lesson.id])

  useEffect(() => {
    function handleMessage(event: MessageEvent<PreviewMessage>) {
      if (event.data?.source !== previewChannel || event.data.runId !== runIdRef.current) {
        return
      }

      if (event.data.type === 'ready') {
        setRunState((currentState) => (currentState === 'error' ? currentState : 'ready'))
        return
      }

      if (event.data.type === 'console' && event.data.level && event.data.message) {
        const level = event.data.level
        const message = event.data.message

        setConsoleEntries((currentEntries) => [
          ...currentEntries,
          {
            id: Date.now() + currentEntries.length,
            level,
            message,
          },
        ])

        if (level === 'error') {
          setRunState('error')
        }
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  useEffect(() => {
    if (!autoRun) {
      return
    }

    const timeoutId = window.setTimeout(() => {
      runPreview(drafts)
    }, 300)

    return () => window.clearTimeout(timeoutId)
  }, [autoRun, drafts])

  const activeCode = drafts[activeLanguage]

  function updateDraft(language: LessonLanguage, code: string) {
    setDrafts((currentDrafts) => ({
      ...currentDrafts,
      [language]: code,
    }))
  }

  function runPreview(nextDrafts: PracticeCode) {
    runIdRef.current += 1
    setConsoleEntries([])
    setRunState('running')
    setPreviewDocument(buildPreviewDocument(nextDrafts, runIdRef.current))
  }

  function resetDrafts() {
    setDrafts(lesson.practice.starterCode)
    setConsoleEntries([])
    runPreview(lesson.practice.starterCode)
  }

  function formatActiveCode() {
    updateDraft(activeLanguage, formatSnippet(activeCode))
  }

  return (
    <div id="panel-practice" role="tabpanel" aria-labelledby="tab-practice" className="lesson-panel lesson-panel--practice">
      <section className="goal-card">
        <div className="goal-card__header">
          <div>
            <p className="goal-card__eyebrow">오늘 할 일</p>
            <h3 className="goal-card__title">{lesson.title} 실습</h3>
          </div>
          <p className={`status-badge status-badge--${runState}`}>{getRunStateLabel(runState)}</p>
        </div>
        <ol className="goal-card__list">
          {lesson.practice.instructions.map((instruction) => (
            <li key={instruction}>{instruction}</li>
          ))}
        </ol>
        {lesson.practice.expectedOutcome ? <p className="goal-card__outcome">완료 기준: {lesson.practice.expectedOutcome}</p> : null}
        {lesson.practice.hints.length > 0 ? (
          <details className="goal-card__hints">
            <summary>힌트 보기</summary>
            <ul>
              {lesson.practice.hints.map((hint) => (
                <li key={hint}>{hint}</li>
              ))}
            </ul>
          </details>
        ) : null}
      </section>

      <section className="practice-workspace">
        <div className="editor-panel">
          <div className="editor-toolbar">
            <div className="editor-toolbar__tabs" role="tablist" aria-label="코드 언어 선택">
              {(['html', 'css', 'javascript'] as LessonLanguage[]).map((language) => (
                <button
                  key={language}
                  type="button"
                  className={`editor-language-tab${activeLanguage === language ? ' editor-language-tab--active' : ''}`}
                  onClick={() => setActiveLanguage(language)}
                >
                  {lessonLanguageLabels[language]}
                </button>
              ))}
            </div>
            <div className="editor-toolbar__actions">
              <button type="button" className="button button--primary" onClick={() => runPreview(drafts)}>
                실행
              </button>
              <button type="button" className="button button--secondary" onClick={resetDrafts}>
                초기화
              </button>
              <button type="button" className="button button--secondary" onClick={formatActiveCode}>
                포맷
              </button>
              <button
                type="button"
                className={`button button--secondary${autoRun ? ' button--secondary-active' : ''}`}
                aria-pressed={autoRun}
                onClick={() => setAutoRun((currentValue) => !currentValue)}
              >
                자동 실행
              </button>
            </div>
          </div>

          <div className="editor-surface">
            <Suspense fallback={<div className="editor-loading">편집기를 불러오는 중...</div>}>
              <PracticeCodeEditor language={activeLanguage} value={activeCode} onChange={(value) => updateDraft(activeLanguage, value)} />
            </Suspense>
          </div>
        </div>

        <div className="preview-column">
          <div className="preview-panel">
            <div className="preview-toolbar">
              <div>
                <p className="preview-toolbar__title">결과 미리보기</p>
                <p className="preview-toolbar__subtitle">코드를 실행하면 여기에서 바로 확인할 수 있어요.</p>
              </div>
              <div className="preview-toolbar__actions">
                {(['mobile', 'tablet', 'desktop'] as PreviewViewport[]).map((viewport) => (
                  <button
                    key={viewport}
                    type="button"
                    className={`viewport-button${previewViewport === viewport ? ' viewport-button--active' : ''}`}
                    onClick={() => setPreviewViewport(viewport)}
                  >
                    {viewport === 'mobile' ? 'M' : viewport === 'tablet' ? 'T' : 'D'}
                  </button>
                ))}
              </div>
            </div>

            <div className={`preview-frame-wrap preview-frame-wrap--${previewViewport}`}>
              <iframe title={`${lesson.title} 미리보기`} className="preview-frame" sandbox="allow-scripts" srcDoc={previewDocument} />
            </div>
          </div>

          <div className={`console-drawer${isConsoleOpen ? ' console-drawer--open' : ''}`}>
            <div className="console-drawer__header">
              <div>
                <p className="console-drawer__title">콘솔</p>
                <p className="console-drawer__subtitle">JavaScript 로그와 오류를 여기에서 볼 수 있어요.</p>
              </div>
              <div className="console-drawer__actions">
                <button type="button" className="button button--secondary button--small" onClick={() => setConsoleEntries([])}>
                  비우기
                </button>
                <button type="button" className="button button--secondary button--small" onClick={() => setIsConsoleOpen((currentValue) => !currentValue)}>
                  {isConsoleOpen ? '접기' : '열기'}
                </button>
              </div>
            </div>
            {isConsoleOpen ? (
              <div className="console-drawer__body">
                {consoleEntries.length === 0 ? (
                  <p className="console-empty">아직 출력된 로그가 없어요.</p>
                ) : (
                  <ul className="console-list">
                    {consoleEntries.map((entry) => (
                      <li key={entry.id} className={`console-list__item console-list__item--${entry.level}`}>
                        <span className="console-list__level">{entry.level}</span>
                        <span>{entry.message}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  )
}

function getPracticeStorageKey(lessonId: string) {
  return `interactive-learning-web:practice:${lessonId}`
}

function resolveInitialDrafts(lessonId: string, starterCode: PracticeCode, practiceSeed: PracticeSeed | null) {
  const storedDrafts = loadFromStorage(getPracticeStorageKey(lessonId), starterCode)

  if (!practiceSeed) {
    return storedDrafts
  }

  return mergePracticeSeed(storedDrafts, practiceSeed)
}

function getRunStateLabel(runState: RunState) {
  switch (runState) {
    case 'idle':
      return '준비됨'
    case 'running':
      return '실행 중'
    case 'ready':
      return '실행 완료'
    case 'error':
      return '오류 있음'
  }
}
