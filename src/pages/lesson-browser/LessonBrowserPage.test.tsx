import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { LessonBrowserPage } from './LessonBrowserPage'

describe('LessonBrowserPage', () => {
  it('renders the default lesson and allows switching lessons from the sidebar', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <LessonBrowserPage />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: '웹 페이지와 파일 수정 루프' })).toBeInTheDocument()
    expect(screen.getAllByText(/학습 코스/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText('HTML 레퍼런스').length).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { name: '이 레슨이 끝나면' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '레퍼런스로 넓혀 보기' })).toBeInTheDocument()

    const relatedLessonsCard = screen.getByRole('heading', { name: '레퍼런스로 넓혀 보기' }).closest('article')
    expect(relatedLessonsCard).not.toBeNull()

    await user.click(within(relatedLessonsCard as HTMLElement).getByRole('button', { name: /문서 뼈대와 메타데이터/i }))

    expect(screen.getByRole('heading', { name: '문서 뼈대와 메타데이터' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '코스로 돌아가 보기' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /폼과 입력 구조/i }))

    expect(screen.getByRole('heading', { name: '폼과 입력 구조' })).toBeInTheDocument()
    expect(screen.getAllByText(/form, label, input, button, select/i).length).toBeGreaterThan(0)
  })
})
