import { z } from 'zod'

export const lessonTrackSchema = z.enum(['course', 'reference'])
export const lessonDomainSchema = z.enum(['foundations', 'html', 'css', 'javascript'])
export const lessonLanguageSchema = z.enum(['html', 'css', 'javascript'])
export const explanationListVariantSchema = z.enum(['bullet', 'check'])

const explanationSectionSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('text'),
    title: z.string().optional(),
    body: z.string(),
  }),
  z.object({
    type: z.literal('list'),
    title: z.string().optional(),
    variant: explanationListVariantSchema,
    items: z.array(z.string()).min(1),
  }),
  z.object({
    type: z.literal('steps'),
    title: z.string().optional(),
    items: z.array(z.string()).min(1),
  }),
  z.object({
    type: z.literal('code'),
    title: z.string().optional(),
    language: lessonLanguageSchema,
    code: z.string(),
    description: z.string().optional(),
  }),
  z.object({
    type: z.literal('tip'),
    title: z.string().optional(),
    body: z.string(),
  }),
])

const practiceCodeSchema = z.object({
  html: z.string(),
  css: z.string(),
  javascript: z.string(),
})

export const lessonSchema = z.object({
  id: z.string(),
  order: z.number().int().nonnegative(),
  track: lessonTrackSchema,
  domain: lessonDomainSchema,
  group: z.object({
    id: z.string(),
    label: z.string(),
  }),
  title: z.string(),
  durationMinutes: z.number().int().positive(),
  summary: z.string(),
  learningGoals: z.array(z.string()).min(1),
  explanationSections: z.array(explanationSectionSchema).min(1),
  relatedLessonIds: z.array(z.string()).default([]),
  practice: z.object({
    instructions: z.array(z.string()).min(1),
    hints: z.array(z.string()).default([]),
    expectedOutcome: z.string().optional(),
    starterCode: practiceCodeSchema,
    solutionCode: practiceCodeSchema.optional(),
  }),
})

export type Lesson = z.infer<typeof lessonSchema>
export type LessonTrack = z.infer<typeof lessonTrackSchema>
export type LessonDomain = z.infer<typeof lessonDomainSchema>
export type LessonLanguage = z.infer<typeof lessonLanguageSchema>
export type ExplanationSection = Lesson['explanationSections'][number]
export type PracticeCode = Lesson['practice']['starterCode']

export const lessonTrackLabels: Record<LessonTrack, string> = {
  course: '학습 코스',
  reference: '레퍼런스 북',
}

export const lessonDomainLabels: Record<LessonDomain, string> = {
  foundations: '웹 기초',
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
}

export const lessonLanguageLabels: Record<LessonLanguage, string> = {
  html: 'HTML',
  css: 'CSS',
  javascript: 'JS',
}

export function getLessonCollectionLabel(lesson: Pick<Lesson, 'track' | 'domain'>) {
  if (lesson.track === 'course') {
    return lessonTrackLabels.course
  }

  if (lesson.domain === 'html') {
    return 'HTML 레퍼런스'
  }

  if (lesson.domain === 'css') {
    return 'CSS 레퍼런스'
  }

  return 'JavaScript 레퍼런스'
}
