import { lazy, Suspense, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getAllLessons, getLessonById } from '../../entities/lesson/lib/lessonRepository'
import { lessonCategoryLabels } from '../../entities/lesson/model/lesson'
import type { LessonCategory } from '../../entities/lesson/model/lesson'
import type { PracticeSeed } from '../../shared/lib/playground'
import { loadFromStorage, saveToStorage } from '../../shared/lib/storage'
import { LessonExplanationPanel } from '../../widgets/lesson-explanation/LessonExplanationPanel'
import { LessonHeader } from '../../widgets/lesson-header/LessonHeader'
import { LessonLayout } from '../../widgets/lesson-layout/LessonLayout'
import { LessonSidebar } from '../../widgets/lesson-sidebar/LessonSidebar'
import { type LessonTabId, LessonTabs } from '../../widgets/lesson-tabs/LessonTabs'

const lessons = getAllLessons()
const defaultLesson = lessons[0]
const LessonPracticePanel = lazy(() =>
  import('../../widgets/lesson-practice/LessonPracticePanel').then((module) => ({
    default: module.LessonPracticePanel,
  })),
)

export function LessonBrowserPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedLessonId = searchParams.get('lesson') ?? defaultLesson.id
  const [searchTerm, setSearchTerm] = useState('')
  const [practiceSeed, setPracticeSeed] = useState<PracticeSeed | null>(null)
  const [visitedLessonIds, setVisitedLessonIds] = useState<string[]>(() => {
    const savedLessonIds = loadFromStorage<string[]>('interactive-learning-web:visited-lessons', [])
    return savedLessonIds.includes(selectedLessonId) ? savedLessonIds : [...savedLessonIds, selectedLessonId]
  })
  const [savedTabsByLesson, setSavedTabsByLesson] = useState<Record<string, LessonTabId>>(() =>
    loadFromStorage<Record<string, LessonTabId>>('interactive-learning-web:lesson-tabs', {}),
  )

  const selectedLesson = getLessonById(selectedLessonId) ?? defaultLesson
  const activeTab = readActiveTab(searchParams.get('tab'), savedTabsByLesson[selectedLesson.id])
  const selectedLessonIndex = lessons.findIndex((lesson) => lesson.id === selectedLesson.id)
  const previousLesson = selectedLessonIndex > 0 ? lessons[selectedLessonIndex - 1] : undefined
  const nextLesson = selectedLessonIndex >= 0 && selectedLessonIndex < lessons.length - 1 ? lessons[selectedLessonIndex + 1] : undefined

  const filteredLessons = lessons.filter((lesson) => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase()

    if (!normalizedSearchTerm) {
      return true
    }

    return `${lesson.title} ${lesson.summary}`.toLowerCase().includes(normalizedSearchTerm)
  })

  const groupedLessons = groupLessonsByCategory(filteredLessons)

  function updateSearchParams(nextLessonId: string, nextTab: LessonTabId) {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('lesson', nextLessonId)
    nextParams.set('tab', nextTab)
    setSearchParams(nextParams, { replace: true })
  }

  function selectLesson(lessonId: string) {
    if (!visitedLessonIds.includes(lessonId)) {
      const nextVisitedLessons = [...visitedLessonIds, lessonId]
      setVisitedLessonIds(nextVisitedLessons)
      saveToStorage('interactive-learning-web:visited-lessons', nextVisitedLessons)
    }

    setPracticeSeed(null)
    const restoredTab = savedTabsByLesson[lessonId] ?? 'explanation'
    updateSearchParams(lessonId, restoredTab)
  }

  function changeTab(tab: LessonTabId, preserveSeed = false) {
    if (!preserveSeed) {
      setPracticeSeed(null)
    }

    const nextTabsByLesson = {
      ...savedTabsByLesson,
      [selectedLesson.id]: tab,
    }

    setSavedTabsByLesson(nextTabsByLesson)
    saveToStorage('interactive-learning-web:lesson-tabs', nextTabsByLesson)
    updateSearchParams(selectedLesson.id, tab)
  }

  function openPracticeFromExplanation(language: PracticeSeed['language'], code: string) {
    setPracticeSeed({
      id: Date.now(),
      language,
      code,
    })
    changeTab('practice', true)
  }

  return (
    <div className="page-shell">
      <LessonLayout
        sidebar={
          <LessonSidebar
            lessonGroups={groupedLessons}
            searchTerm={searchTerm}
            selectedLessonId={selectedLesson.id}
            visitedLessonIds={visitedLessonIds}
            onSearchTermChange={setSearchTerm}
            onSelectLesson={selectLesson}
          />
        }
        main={
          <div className="page-main">
            <LessonHeader
              currentLesson={selectedLesson}
              lessonIndex={selectedLessonIndex}
              totalLessons={lessons.length}
              previousLesson={previousLesson}
              nextLesson={nextLesson}
              onSelectLesson={selectLesson}
            />

            <LessonTabs activeTab={activeTab} onChange={changeTab} />

            {activeTab === 'explanation' ? (
              <LessonExplanationPanel lesson={selectedLesson} onOpenPractice={openPracticeFromExplanation} />
            ) : (
              <Suspense fallback={<div className="lesson-card">실습 환경을 준비하고 있어요...</div>}>
                <LessonPracticePanel key={`${selectedLesson.id}:${practiceSeed?.id ?? 'default'}`} lesson={selectedLesson} practiceSeed={practiceSeed} />
              </Suspense>
            )}
          </div>
        }
      />
    </div>
  )
}

function readActiveTab(tabFromUrl: string | null, tabFromStorage: LessonTabId | undefined): LessonTabId {
  if (tabFromUrl === 'practice' || tabFromUrl === 'explanation') {
    return tabFromUrl
  }

  return tabFromStorage ?? 'explanation'
}

function groupLessonsByCategory(lessonsToGroup: typeof lessons) {
  const orderedCategories: LessonCategory[] = ['getting-started', 'html', 'css', 'javascript']

  return orderedCategories
    .map((category) => ({
      label: lessonCategoryLabels[category],
      lessons: lessonsToGroup.filter((lesson) => lesson.category === category),
    }))
    .filter((group) => group.lessons.length > 0)
}
