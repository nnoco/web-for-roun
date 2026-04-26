import type { ExplanationSection, Lesson, LessonLanguage } from '../../entities/lesson/model/lesson'
import { lessonLanguageLabels } from '../../entities/lesson/model/lesson'

type LessonExplanationPanelProps = {
  lesson: Lesson
  onOpenPractice: (language: LessonLanguage, code: string) => void
}

export function LessonExplanationPanel({ lesson, onOpenPractice }: LessonExplanationPanelProps) {
  return (
    <div id="panel-explanation" role="tabpanel" aria-labelledby="tab-explanation" className="lesson-panel">
      {lesson.explanationSections.map((section, index) => (
        <ExplanationCard key={`${section.type}-${index}`} section={section} onOpenPractice={onOpenPractice} />
      ))}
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
