import { lessonSchema, type Lesson } from '../model/lesson'
import { lessonContent } from '../../../content/lessons'

const validatedLessons = lessonSchema.array().parse(lessonContent).sort((left, right) => left.order - right.order)

export function getAllLessons(): Lesson[] {
  return validatedLessons
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return validatedLessons.find((lesson) => lesson.id === lessonId)
}
