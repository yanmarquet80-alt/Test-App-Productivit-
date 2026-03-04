import { CalendarDays, CheckSquare, FolderOpen, BarChart2 } from 'lucide-react'
import { useAppState, useAppDispatch } from '@/store/AppContext'
import type { Page } from '@/types/store'
import { cn } from '@/lib/utils'

const NAV_ITEMS: { page: Page; icon: typeof CalendarDays; label: string }[] = [
  { page: 'today', icon: CalendarDays, label: "Aujourd'hui" },
  { page: 'stats', icon: BarChart2, label: 'Statistiques' },
  { page: 'habits', icon: CheckSquare, label: 'Habitudes' },
  { page: 'categories', icon: FolderOpen, label: 'Catégories' },
]

export function Sidebar() {
  const { ui } = useAppState()
  const dispatch = useAppDispatch()

  return (
    <aside
      style={{ width: 220, minWidth: 220, backgroundColor: 'var(--surface)', borderRight: '1px solid var(--border)' }}
      className="flex flex-col h-screen sticky top-0"
    >
      {/* Logo */}
      <div className="px-5 py-5 border-b" style={{ borderColor: 'var(--border)' }}>
        <span className="text-sm font-semibold tracking-tight" style={{ color: 'var(--text)' }}>
          Habitudes
        </span>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Suivi personnel</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">
        {NAV_ITEMS.map(({ page, icon: Icon, label }) => {
          const isActive = ui.activePage === page
          return (
            <button
              key={page}
              onClick={() => dispatch({ type: 'NAVIGATE', payload: { page } })}
              className={cn(
                'flex items-center gap-3 w-full py-2 text-sm rounded-lg transition-colors duration-150 ease-in-out',
                isActive
                  ? 'border-l-2 pl-[14px] pr-4'
                  : 'border-l-2 border-transparent pl-[14px] pr-4'
              )}
              style={{
                borderLeftColor: isActive ? 'var(--accent)' : 'transparent',
                color: isActive ? 'var(--text)' : 'var(--text-sub)',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text)'
                  ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--surface-hover)'
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-sub)'
                  ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'
                }
              }}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t flex items-center gap-3" style={{ borderColor: 'var(--border)' }}>
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0"
          style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
        >
          YM
        </div>
        <span className="text-xs truncate" style={{ color: 'var(--text-sub)' }}>Mon espace</span>
      </div>
    </aside>
  )
}
