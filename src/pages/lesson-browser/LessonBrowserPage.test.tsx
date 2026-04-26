import { render, screen } from '@testing-library/react'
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

    expect(screen.getByRole('heading', { name: '웹 페이지가 무엇인지' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /글자색과 배경색 바꾸기/i }))

    expect(screen.getByRole('heading', { name: '글자색과 배경색 바꾸기' })).toBeInTheDocument()
    expect(screen.getByText(/CSS는 화면의 분위기를 만드는 가장 쉬운 도구/i)).toBeInTheDocument()
  })
})
