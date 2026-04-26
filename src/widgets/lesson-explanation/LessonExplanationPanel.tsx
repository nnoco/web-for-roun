import type { ExplanationSection, Lesson, LessonLanguage } from '../../entities/lesson/model/lesson'
import { getLessonCollectionLabel, lessonLanguageLabels } from '../../entities/lesson/model/lesson'

type LessonExplanationPanelProps = {
  lesson: Lesson
  relatedLessons: Lesson[]
  onOpenPractice: (language: LessonLanguage, code: string) => void
  onSelectLesson: (lessonId: string) => void
}

export function LessonExplanationPanel({ lesson, relatedLessons, onOpenPractice, onSelectLesson }: LessonExplanationPanelProps) {
  return (
    <div id="panel-explanation" role="tabpanel" aria-labelledby="tab-explanation" className="lesson-panel">
      {lesson.explanationSections.map((section, index) => (
        <ExplanationCard key={`${section.type}-${index}`} section={section} onOpenPractice={onOpenPractice} />
      ))}
      {relatedLessons.length > 0 ? <RelatedLessonsCard lesson={lesson} relatedLessons={relatedLessons} onSelectLesson={onSelectLesson} /> : null}
    </div>
  )
}

type ExplanationCardProps = {
  section: ExplanationSection
  onOpenPractice: (language: LessonLanguage, code: string) => void
}

function ExplanationCard({ section, onOpenPractice }: ExplanationCardProps) {
  if (section.type === 'text') {
    return (
      <article className="lesson-card">
        {section.title ? <h3 className="lesson-card__title">{section.title}</h3> : null}
        <p className="lesson-card__body">{section.body}</p>
      </article>
    )
  }

  if (section.type === 'list') {
    return (
      <article className="lesson-card">
        {section.title ? <h3 className="lesson-card__title">{section.title}</h3> : null}
        <ul className={`lesson-card__list lesson-card__list--${section.variant}`}>
          {section.items.map((item) => (
            <li key={item} className="lesson-card__list-item">
              {item}
            </li>
          ))}
        </ul>
      </article>
    )
  }

  if (section.type === 'steps') {
    return (
      <article className="lesson-card">
        {section.title ? <h3 className="lesson-card__title">{section.title}</h3> : null}
        <ol className="lesson-card__steps">
          {section.items.map((item) => (
            <li key={item} className="lesson-card__step-item">
              {item}
            </li>
          ))}
        </ol>
      </article>
    )
  }

  if (section.type === 'tip') {
    return (
      <article className="lesson-card lesson-card--tip">
        <h3 className="lesson-card__title">{section.title ?? '도움말'}</h3>
        <p className="lesson-card__body">{section.body}</p>
      </article>
    )
  }

  return (
    <article className="lesson-card lesson-card--code">
      <div className="lesson-card__header">
        <div>
          {section.title ? <h3 className="lesson-card__title">{section.title}</h3> : null}
          {section.description ? <p className="lesson-card__body">{section.description}</p> : null}
        </div>
        <div className="lesson-card__controls">
          <span className={`language-pill language-pill--${section.language}`}>{lessonLanguageLabels[section.language]}</span>
          <button type="button" className="button button--secondary button--small" onClick={() => onOpenPractice(section.language, section.code)}>
            실습에서 열기
          </button>
        </div>
      </div>
      <pre className="code-block">
        <code>{section.code}</code>
      </pre>
    </article>
  )
}

type RelatedLessonsCardProps = {
  lesson: Lesson
  relatedLessons: Lesson[]
  onSelectLesson: (lessonId: string) => void
}

function RelatedLessonsCard({ lesson, relatedLessons, onSelectLesson }: RelatedLessonsCardProps) {
  const title = lesson.track === 'course' ? '레퍼런스로 넓혀 보기' : '코스로 돌아가 보기'
  const description =
    lesson.track === 'course'
      ? '지금 배운 개념을 사전형 페이지에서 더 자세히 읽고, 필요한 순간 다시 꺼내 보세요.'
      : '이 항목이 실제 학습 흐름 안에서 어디에 쓰이는지 코스 레슨으로 다시 연결해 보세요.'

  return (
    <article className="lesson-card lesson-card--related">
      <div className="lesson-card__header">
        <div>
          <h3 className="lesson-card__title">{title}</h3>
          <p className="lesson-card__body">{description}</p>
        </div>
      </div>
      <div className="related-lesson-grid">
        {relatedLessons.map((relatedLesson) => (
          <button key={relatedLesson.id} type="button" className="related-lesson-card" onClick={() => onSelectLesson(relatedLesson.id)}>
            <span className="related-lesson-card__eyebrow">{getLessonCollectionLabel(relatedLesson)}</span>
            <span className="related-lesson-card__title">{relatedLesson.title}</span>
            <span className="related-lesson-card__summary">{relatedLesson.summary}</span>
            <span className="related-lesson-card__meta">
              {relatedLesson.group.label} · {relatedLesson.durationMinutes}분
            </span>
          </button>
        ))}
      </div>
    </article>
  )
}
