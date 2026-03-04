import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { useAppState } from '@/store/AppContext'
import { usePomodoro } from '@/hooks/usePomodoro'
import { TodayPage } from '@/pages/TodayPage'
import { StatsPage } from '@/pages/StatsPage'
import { HabitsPage } from '@/pages/HabitsPage'
import { CategoriesPage } from '@/pages/CategoriesPage'

function PageRouter() {
  const { ui } = useAppState()
  switch (ui.activePage) {
    case 'today': return <TodayPage />
    case 'stats': return <StatsPage />
    case 'habits': return <HabitsPage />
    case 'categories': return <CategoriesPage />
    default: return <TodayPage />
  }
}

export function AppShell() {
  usePomodoro()

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'var(--bg)' }}>
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto flex flex-col">
          <PageRouter />
        </main>
      </div>
    </div>
  )
}
