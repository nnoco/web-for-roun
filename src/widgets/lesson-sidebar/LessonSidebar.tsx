import type { Lesson } from '../../entities/lesson/model/lesson'

type LessonGroup = {
  label: string
  lessons: Lesson[]
}

type LessonSidebarProps = {
  lessonGroups: LessonGroup[]
  searchTerm: string
  selectedLessonId: string
  visitedLessonIds: string[]
  onSearchTermChange: (value: string) => void
  onSelectLesson: (lessonId: string) => void
}

export function LessonSidebar({
  lessonGroups,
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
        <p className="sidebar-brand__copy">처음 배우는 사람도 한 단계씩 따라갈 수 있게 짧은 레슨으로 구성했습니다.</p>
      </div>

      <label className="sidebar-search">
        <span className="sidebar-search__label">레슨 검색</span>
        <input
          className="sidebar-search__input"
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          placeholder="예: 제목, 문단, 색상"
        />
      </label>

      <div className="sidebar-groups">
        {lessonGroups.length === 0 ? <p className="sidebar-empty">검색 결과가 없어요. 다른 단어로 찾아보세요.</p> : null}

        {lessonGroups.map((group) => (
          <details key={group.label} className="lesson-group" open>
            <summary className="lesson-group__summary">{group.label}</summary>
            <div className="lesson-group__items">
              {group.lessons.map((lesson) => {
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
    </div>
  )
}
