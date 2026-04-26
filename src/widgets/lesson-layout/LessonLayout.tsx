import type { ReactNode } from 'react'

type LessonLayoutProps = {
  sidebar: ReactNode
  main: ReactNode
}

export function LessonLayout({ sidebar, main }: LessonLayoutProps) {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">{sidebar}</aside>
      <main className="app-main">{main}</main>
    </div>
  )
}
