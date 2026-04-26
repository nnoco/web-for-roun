import { describe, expect, it } from 'vitest'
import { getAllLessons } from './lessonRepository'

describe('lessonRepository', () => {
  it('returns lessons sorted by order and validated', () => {
    const lessons = getAllLessons()

    expect(lessons.length).toBeGreaterThanOrEqual(3)
    expect(lessons.map((lesson) => lesson.order)).toEqual([0, 1, 2])
    expect(lessons[0]?.id).toBe('welcome-to-the-web')
  })
})
