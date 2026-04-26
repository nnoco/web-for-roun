import { Route, Routes } from 'react-router-dom'
import { LessonBrowserPage } from '../../pages/lesson-browser/LessonBrowserPage'

export function AppRouter() {
  return (
    <Routes>
      <Route path="*" element={<LessonBrowserPage />} />
    </Routes>
  )
}
