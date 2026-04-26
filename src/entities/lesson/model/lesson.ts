import { z } from 'zod'

export const lessonCategorySchema = z.enum(['getting-started', 'html', 'css', 'javascript'])
export const lessonLanguageSchema = z.enum(['html', 'css', 'javascript'])

const explanationSectionSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('text'),
    title: z.string().optional(),
    body: z.string(),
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
  title: z.string(),
  category: lessonCategorySchema,
  durationMinutes: z.number().int().positive(),
  summary: z.string(),
  learningGoals: z.array(z.string()).min(1),
  explanationSections: z.array(explanationSectionSchema).min(1),
  practice: z.object({
    instructions: z.array(z.string()).min(1),
    hints: z.array(z.string()).default([]),
    expectedOutcome: z.string().optional(),
    starterCode: practiceCodeSchema,
    solutionCode: practiceCodeSchema.optional(),
  }),
})

export type Lesson = z.infer<typeof lessonSchema>
export type LessonCategory = z.infer<typeof lessonCategorySchema>
export type LessonLanguage = z.infer<typeof lessonLanguageSchema>
export type ExplanationSection = Lesson['explanationSections'][number]
export type PracticeCode = Lesson['practice']['starterCode']

export const lessonCategoryLabels: Record<LessonCategory, string> = {
  'getting-started': '시작하기',
  html: 'HTML 기초',
  css: 'CSS 기초',
  javascript: 'JavaScript 기초',
}

export const lessonLanguageLabels: Record<LessonLanguage, string> = {
  html: 'HTML',
  css: 'CSS',
  javascript: 'JS',
}
