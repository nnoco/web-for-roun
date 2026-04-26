import { describe, expect, it } from 'vitest'
import { getAllLessons } from './lessonRepository'

describe('lessonRepository', () => {
  it('returns lessons sorted by order and validated', () => {
    const lessons = getAllLessons()
    const lessonIds = new Set(lessons.map((lesson) => lesson.id))

    expect(lessons.length).toBeGreaterThanOrEqual(100)
    expect(lessons[0]?.id).toBe('course-web-loop')
    expect(lessons.every((lesson, index) => lesson.order === index)).toBe(true)
    expect(lessons.some((lesson) => lesson.track === 'reference' && lesson.domain === 'html')).toBe(true)
    expect(lessons.every((lesson) => lesson.relatedLessonIds.every((relatedLessonId) => lessonIds.has(relatedLessonId)))).toBe(true)
    expect(lessons.every((lesson) => lesson.relatedLessonIds.length > 0)).toBe(true)
    expect(
      lessons.every((lesson) =>
        lesson.relatedLessonIds.every((relatedLessonId) => lessons.find((candidate) => candidate.id === relatedLessonId)?.track !== lesson.track),
      ),
    ).toBe(true)
  })
})
