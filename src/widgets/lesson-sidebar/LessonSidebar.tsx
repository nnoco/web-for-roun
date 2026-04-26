import type { Lesson } from '../../entities/lesson/model/lesson'

type LessonSection = {
  id: string
  label: string
  lessons: Lesson[]
}

type LessonCollection = {
  id: string
  label: string
  description: string
  sections: LessonSection[]
}

type LessonSidebarProps = {
  lessonCollections: LessonCollection[]
  searchTerm: string
  selectedLessonId: string
  visitedLessonIds: string[]
  onSearchTermChange: (value: string) => void
  onSelectLesson: (lessonId: string) => void
}

export function LessonSidebar({
  lessonCollections,
  searchTerm,
  selectedLessonId,
  visitedLessonIds,
  onSearchTermChange,
  onSelectLesson,
}: LessonSidebarProps) {
  return (
    <div className="sidebar-panel">
      <div className="sidebar-brand">
        <p className="sidebar-brand__eyebrow">Interactive Learning</p>
        <h1 className="sidebar-brand__title">HTML · CSS · JavaScript</h1>
        <p className="sidebar-brand__copy">앞쪽은 차례대로 따라가는 학습 코스, 뒤쪽은 찾아보는 레퍼런스 북으로 구성했습니다.</p>
      </div>

      <label className="sidebar-search">
        <span className="sidebar-search__label">레슨 검색</span>
        <input
          className="sidebar-search__input"
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          placeholder="예: flex, form, title, localStorage"
        />
      </label>

      <div className="sidebar-groups">
        {lessonCollections.length === 0 ? <p className="sidebar-empty">검색 결과가 없어요. 다른 단어로 찾아보세요.</p> : null}

        {lessonCollections.map((collection) => (
          <section key={collection.id} className="lesson-collection">
            <div className="lesson-collection__header">
              <p className="lesson-collection__eyebrow">{collection.label}</p>
              <p className="lesson-collection__copy">{collection.description}</p>
            </div>

            <div className="lesson-collection__sections">
              {collection.sections.map((section) => (
                <details key={section.id} className="lesson-group" open>
                  <summary className="lesson-group__summary">{section.label}</summary>
                  <div className="lesson-group__items">
                    {section.lessons.map((lesson) => {
                      const isActive = lesson.id === selectedLessonId
                      const isVisited = visitedLessonIds.includes(lesson.id)

                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          className={`lesson-nav-item${isActive ? ' lesson-nav-item--active' : ''}`}
                          onClick={() => onSelectLesson(lesson.id)}
                        >
                          <span className={`lesson-nav-item__dot${isVisited ? ' lesson-nav-item__dot--visited' : ''}`} aria-hidden="true" />
                          <span className="lesson-nav-item__content">
                            <span className="lesson-nav-item__title">{lesson.title}</span>
                            <span className="lesson-nav-item__meta">{lesson.durationMinutes}분</span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
