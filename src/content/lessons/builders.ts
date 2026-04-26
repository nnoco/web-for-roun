import type { ExplanationSection, Lesson, LessonDomain, LessonLanguage, LessonTrack, PracticeCode } from '../../entities/lesson/model/lesson'

export type LessonSeed = Omit<Lesson, 'order'>

type CodeExample = {
  title: string
  language: LessonLanguage
  code: string
  description?: string
}

type CourseLessonInput = {
  id: string
  title: string
  durationMinutes: number
  summary: string
  learningGoals: string[]
  whyItMatters?: string
  concepts?: string[]
  exampleDirection?: string
  commonMistakes?: string
  nextBridge?: string
  practice: {
    instructions: string[]
    hints?: string[]
    expectedOutcome: string
    starterCode: PracticeCode
    solutionCode?: PracticeCode
  }
  exampleCode?: CodeExample
}

type ReferenceLessonInput = {
  id: string
  title: string
  durationMinutes: number
  summary: string
  learningGoals: string[]
  scope: string
  coreMeaning?: string
  whenToUse?: string
  whenNotToUse?: string
  pitfalls?: string
  practice: {
    instructions: string[]
    hints?: string[]
    expectedOutcome: string
    starterCode: PracticeCode
    solutionCode?: PracticeCode
  }
  exampleCode?: CodeExample
}

type LessonGroupMeta = {
  groupId: string
  groupLabel: string
  track: LessonTrack
  domain: LessonDomain
}

const baseReferenceStyles = `body {
  margin: 0;
  padding: 24px;
  font-family: "Pretendard Variable", "SUIT Variable", sans-serif;
  line-height: 1.6;
  color: #1f2937;
  background: linear-gradient(180deg, #fffdf8 0%, #f7fbff 100%);
}

.demo-card {
  max-width: 720px;
  border: 1px solid #dbe3ee;
  border-radius: 20px;
  padding: 24px;
  background: white;
  box-shadow: 0 18px 32px rgba(15, 23, 42, 0.06);
}

.demo-card h1,
.demo-card h2,
.demo-card h3,
.demo-card p {
  margin-top: 0;
}

.demo-note {
  margin-top: 16px;
  padding: 14px 16px;
  border-radius: 14px;
  background: #edf5ff;
  color: #24467b;
}

button {
  border: 0;
  border-radius: 999px;
  padding: 10px 16px;
  background: #2563eb;
  color: white;
  font-weight: 700;
}
`

export function withOrders(seeds: LessonSeed[]) {
  return seeds.map((lesson, index) => ({
    ...lesson,
    order: index,
  }))
}

export function createCourseGroup(meta: LessonGroupMeta, lessons: CourseLessonInput[]): LessonSeed[] {
  return lessons.map((lesson) => createCourseLesson(meta, lesson))
}

export function createReferenceGroup(meta: LessonGroupMeta, lessons: ReferenceLessonInput[]): LessonSeed[] {
  return lessons.map((lesson) => createReferenceLesson(meta, lesson))
}

export function htmlPractice(html: string, css = baseReferenceStyles, javascript = ''): PracticeCode {
  return {
    html: `${html.trim()}\n`,
    css: `${css.trim()}\n`,
    javascript: javascript ? `${javascript.trim()}\n` : '',
  }
}

export function cssPractice(html: string, css: string, javascript = ''): PracticeCode {
  return {
    html: `${html.trim()}\n`,
    css: `${css.trim()}\n`,
    javascript: javascript ? `${javascript.trim()}\n` : '',
  }
}

export function jsPractice(html: string, css: string, javascript: string): PracticeCode {
  return {
    html: `${html.trim()}\n`,
    css: `${css.trim()}\n`,
    javascript: `${javascript.trim()}\n`,
  }
}

function createCourseLesson(meta: LessonGroupMeta, lesson: CourseLessonInput): LessonSeed {
  const whyItMatters = lesson.whyItMatters ?? lesson.summary
  const concepts = lesson.concepts ?? lesson.learningGoals
  const exampleDirection = lesson.exampleDirection ?? '짧은 예제를 통해 이 개념이 화면과 코드에 어떤 변화를 만드는지 확인합니다.'
  const commonMistakes = lesson.commonMistakes ?? '코드를 한 번에 많이 바꾸기보다 한 줄씩 바꾸며 결과를 확인하세요.'
  const nextBridge = lesson.nextBridge ?? '이 레슨의 감각을 유지한 채 다음 단계에서 같은 개념을 조금 더 넓은 문맥으로 다시 씁니다.'
  const explanationSections: ExplanationSection[] = [
    textSection('무엇을 배우나요?', lesson.summary),
    listSection('이 레슨이 끝나면', lesson.learningGoals, 'check'),
    textSection('왜 필요한가요?', whyItMatters),
    listSection('핵심 개념 미리 보기', concepts, 'bullet'),
    textSection('예시 장면', exampleDirection),
  ]

  if (lesson.exampleCode) {
    explanationSections.push(codeSection(lesson.exampleCode))
  }

  explanationSections.push(stepsSection('실습에서 확인할 순서', lesson.practice.instructions))
  explanationSections.push(tipSection('자주 하는 실수', commonMistakes))
  explanationSections.push(tipSection('다음으로 연결되는 내용', nextBridge))

  return {
    id: lesson.id,
    track: meta.track,
    domain: meta.domain,
    group: {
      id: meta.groupId,
      label: meta.groupLabel,
    },
    title: lesson.title,
    durationMinutes: lesson.durationMinutes,
    summary: lesson.summary,
    learningGoals: lesson.learningGoals,
    explanationSections,
    relatedLessonIds: [],
    practice: {
      instructions: lesson.practice.instructions,
      hints: lesson.practice.hints ?? [],
      expectedOutcome: lesson.practice.expectedOutcome,
      starterCode: lesson.practice.starterCode,
      solutionCode: lesson.practice.solutionCode,
    },
  }
}

function createReferenceLesson(meta: LessonGroupMeta, lesson: ReferenceLessonInput): LessonSeed {
  const coreMeaning = lesson.coreMeaning ?? lesson.summary
  const whenToUse = lesson.whenToUse ?? '이 항목이 문제를 더 명확하게 풀어 줄 때 사용합니다.'
  const whenNotToUse = lesson.whenNotToUse ?? '모양만 흉내 내려고 같은 역할이 아닌 곳에 억지로 사용하지 않습니다.'
  const pitfalls = lesson.pitfalls ?? '브라우저 기본 동작과 접근성 의미를 함께 확인하세요.'
  const explanationSections: ExplanationSection[] = [
    textSection('이 항목은 무엇인가요?', coreMeaning),
    listSection('핵심 포인트', lesson.learningGoals, 'check'),
    textSection('범위와 역할', lesson.scope),
    textSection('언제 쓰나요?', whenToUse),
    tipSection('이럴 때는 다른 방법을 먼저 생각해 보세요', whenNotToUse),
  ]

  if (lesson.exampleCode) {
    explanationSections.push(codeSection(lesson.exampleCode))
  }

  explanationSections.push(stepsSection('바로 실험해 볼 순서', lesson.practice.instructions))
  explanationSections.push(tipSection('주의할 점', pitfalls))

  return {
    id: lesson.id,
    track: meta.track,
    domain: meta.domain,
    group: {
      id: meta.groupId,
      label: meta.groupLabel,
    },
    title: lesson.title,
    durationMinutes: lesson.durationMinutes,
    summary: lesson.summary,
    learningGoals: lesson.learningGoals,
    explanationSections,
    relatedLessonIds: [],
    practice: {
      instructions: lesson.practice.instructions,
      hints: lesson.practice.hints ?? [],
      expectedOutcome: lesson.practice.expectedOutcome,
      starterCode: lesson.practice.starterCode,
      solutionCode: lesson.practice.solutionCode,
    },
  }
}

function textSection(title: string, body: string): ExplanationSection {
  return {
    type: 'text',
    title,
    body,
  }
}

function listSection(title: string, items: string[], variant: 'bullet' | 'check'): ExplanationSection {
  return {
    type: 'list',
    title,
    variant,
    items,
  }
}

function stepsSection(title: string, items: string[]): ExplanationSection {
  return {
    type: 'steps',
    title,
    items,
  }
}

function tipSection(title: string, body: string): ExplanationSection {
  return {
    type: 'tip',
    title,
    body,
  }
}

function codeSection(example: CodeExample): ExplanationSection {
  return {
    type: 'code',
    title: example.title,
    language: example.language,
    code: `${example.code.trim()}\n`,
    description: example.description,
  }
}
