import type { Lesson } from '../../entities/lesson/model/lesson'
import { getLessonCollectionLabel } from '../../entities/lesson/model/lesson'

type LessonHeaderProps = {
  currentLesson: Lesson
  lessonIndex: number
  totalLessons: number
  previousLesson?: Lesson
  nextLesson?: Lesson
  onSelectLesson: (lessonId: string) => void
}

export function LessonHeader({
  currentLesson,
  lessonIndex,
  totalLessons,
  previousLesson,
  nextLesson,
  onSelectLesson,
}: LessonHeaderProps) {
  return (
    <header className="lesson-header">
      <div className="topbar">
        <div>
          <p className="topbar__eyebrow">{getLessonCollectionLabel(currentLesson)}</p>
          <p className="topbar__breadcrumb">
            {currentLesson.group.label} · {lessonIndex + 1} / {totalLessons}
          </p>
        </div>
        <p className="topbar__progress">예상 시간 {currentLesson.durationMinutes}분</p>
      </div>

      <div className="lesson-hero">
        <div className="lesson-hero__copy">
          <h2 className="lesson-hero__title">{currentLesson.title}</h2>
          <p className="lesson-hero__summary">{currentLesson.summary}</p>
        </div>

        <div className="lesson-hero__actions">
          {previousLesson ? (
            <button type="button" className="button button--secondary" onClick={() => onSelectLesson(previousLesson.id)}>
              이전 레슨
            </button>
          ) : null}
          {nextLesson ? (
            <button type="button" className="button button--secondary" onClick={() => onSelectLesson(nextLesson.id)}>
              다음 레슨
            </button>
          ) : null}
        </div>
      </div>

      <ul className="lesson-goals">
        {currentLesson.learningGoals.map((goal) => (
          <li key={goal} className="lesson-goals__item">
            {goal}
          </li>
        ))}
      </ul>
    </header>
  )
}
