import { lazy, Suspense, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getAllLessons, getLessonById } from '../../entities/lesson/lib/lessonRepository'
import { lessonDomainLabels, lessonTrackLabels } from '../../entities/lesson/model/lesson'
import type { Lesson } from '../../entities/lesson/model/lesson'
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
  const relatedLessons = resolveRelatedLessons(selectedLesson)

  const filteredLessons = lessons.filter((lesson) => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase()

    if (!normalizedSearchTerm) {
      return true
    }

    return `${lesson.title} ${lesson.summary} ${lesson.group.label}`.toLowerCase().includes(normalizedSearchTerm)
  })

  const lessonCollections = groupLessonsForSidebar(filteredLessons)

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
            lessonCollections={lessonCollections}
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
              <LessonExplanationPanel lesson={selectedLesson} relatedLessons={relatedLessons} onOpenPractice={openPracticeFromExplanation} onSelectLesson={selectLesson} />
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

type SidebarCollection = {
  id: SidebarCollectionId
  label: string
  description: string
  sections: Array<{
    id: string
    label: string
    lessons: Lesson[]
  }>
}

type SidebarCollectionId = 'course' | 'html-reference' | 'css-reference' | 'javascript-reference'

function groupLessonsForSidebar(lessonsToGroup: Lesson[]): SidebarCollection[] {
  const orderedCollections: SidebarCollectionId[] = ['course', 'html-reference', 'css-reference', 'javascript-reference']

  const collections = orderedCollections.map((collectionId) => {
      const collectionLessons = lessonsToGroup.filter((lesson) => getCollectionId(lesson) === collectionId)

      if (collectionLessons.length === 0) {
        return null
      }

      const sections = new Map<string, SidebarCollection['sections'][number]>()

      collectionLessons.forEach((lesson) => {
        if (!sections.has(lesson.group.id)) {
          sections.set(lesson.group.id, {
            id: lesson.group.id,
            label: lesson.group.label,
            lessons: [],
          })
        }

        sections.get(lesson.group.id)?.lessons.push(lesson)
      })

      return {
        id: collectionId,
        label: getCollectionLabel(collectionId, collectionLessons[0]),
        description: getCollectionDescription(collectionId),
        sections: [...sections.values()],
      }
    })

  return collections.filter((collection): collection is SidebarCollection => collection !== null)
}

function getCollectionId(lesson: Pick<Lesson, 'track' | 'domain'>): SidebarCollectionId {
  if (lesson.track === 'course') {
    return 'course'
  }

  return `${lesson.domain}-reference` as SidebarCollectionId
}

function getCollectionLabel(collectionId: SidebarCollectionId, firstLesson: Lesson) {
  if (collectionId === 'course') {
    return lessonTrackLabels.course
  }

  return `${lessonDomainLabels[firstLesson.domain]} 레퍼런스`
}

function getCollectionDescription(collectionId: SidebarCollectionId) {
  if (collectionId === 'course') {
    return '순서대로 따라가며 기본기를 쌓는 경로'
  }

  if (collectionId === 'html-reference') {
    return '문서 구조와 태그 카테고리를 찾아보는 사전'
  }

  if (collectionId === 'css-reference') {
    return '선택자, 속성군, 레이아웃 패턴을 찾아보는 사전'
  }

  return '언어, DOM, 비동기, 브라우저 API를 찾아보는 사전'
}

function resolveRelatedLessons(lesson: Lesson) {
  const resolvedLessons = lesson.relatedLessonIds
    .map((relatedLessonId) => getLessonById(relatedLessonId))
    .filter((relatedLesson): relatedLesson is Lesson => relatedLesson !== undefined && relatedLesson.id !== lesson.id)

  return resolvedLessons.filter((relatedLesson, index) => resolvedLessons.findIndex((candidate) => candidate.id === relatedLesson.id) === index)
}
