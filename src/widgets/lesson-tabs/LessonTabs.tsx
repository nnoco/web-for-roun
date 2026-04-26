export type LessonTabId = 'explanation' | 'practice'

type LessonTabsProps = {
  activeTab: LessonTabId
  onChange: (tab: LessonTabId) => void
}

export function LessonTabs({ activeTab, onChange }: LessonTabsProps) {
  return (
    <div className="lesson-tabs" role="tablist" aria-label="레슨 보기 방식">
      <button
        id="tab-explanation"
        type="button"
        role="tab"
        aria-selected={activeTab === 'explanation'}
        aria-controls="panel-explanation"
        tabIndex={activeTab === 'explanation' ? 0 : -1}
        className={`lesson-tab${activeTab === 'explanation' ? ' lesson-tab--active' : ''}`}
        onClick={() => onChange('explanation')}
      >
        설명
      </button>
      <button
        id="tab-practice"
        type="button"
        role="tab"
        aria-selected={activeTab === 'practice'}
        aria-controls="panel-practice"
        tabIndex={activeTab === 'practice' ? 0 : -1}
        className={`lesson-tab${activeTab === 'practice' ? ' lesson-tab--active' : ''}`}
        onClick={() => onChange('practice')}
      >
        실습
      </button>
    </div>
  )
}
