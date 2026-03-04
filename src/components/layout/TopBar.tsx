import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { useAppState, useAppDispatch } from '@/store/AppContext'
import { formatDisplayDate, subtractDays, addDays, todayISO, isFuture } from '@/lib/dateUtils'
import { cn } from '@/lib/utils'

const PAGE_TITLES: Record<string, string> = {
  today: 'Aujourd\'hui',
  stats: 'Statistiques',
  habits: 'Mes habitudes',
  categories: 'Catégories',
  timer: 'Pomodoro',
}

export function TopBar() {
  const { ui } = useAppState()
  const dispatch = useAppDispatch()

  const showDateNav = ui.activePage === 'today'
  const nextDate = addDays(ui.selectedDate, 1)

  return (
    <header
      className="flex items-center justify-between px-8 border-b flex-shrink-0"
      style={{
        height: 56,
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg)',
      }}
    >
      <div className="flex items-center gap-4">
        <h1 className="text-sm font-medium" style={{ color: 'var(--text)' }}>
          {PAGE_TITLES[ui.activePage] ?? ''}
        </h1>
        {showDateNav && (
          <div className="flex items-center gap-1">
            <button
              onClick={() =>
                dispatch({ type: 'SET_SELECTED_DATE', payload: { date: subtractDays(ui.selectedDate, 1) } })
              }
              className={cn(
                'p-1 rounded transition-colors duration-150',
                'hover:bg-[var(--surface-hover)]'
              )}
              style={{ color: 'var(--text-sub)' }}
            >
              <ChevronLeft size={14} />
            </button>
            <span className="text-xs capitalize px-1" style={{ color: 'var(--text-sub)' }}>
              {formatDisplayDate(ui.selectedDate)}
            </span>
            <button
              onClick={() => {
                if (!isFuture(nextDate)) {
                  dispatch({ type: 'SET_SELECTED_DATE', payload: { date: nextDate } })
                }
              }}
              disabled={isFuture(nextDate)}
              className={cn(
                'p-1 rounded transition-colors duration-150',
                !isFuture(nextDate) ? 'hover:bg-[var(--surface-hover)]' : 'opacity-30 cursor-not-allowed'
              )}
              style={{ color: 'var(--text-sub)' }}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        {ui.activePage !== 'today' && ui.selectedDate !== todayISO() && (
          <button
            onClick={() => dispatch({ type: 'SET_SELECTED_DATE', payload: { date: todayISO() } })}
            className="text-xs px-3 py-1.5 rounded-lg transition-colors duration-150"
            style={{ color: 'var(--text-sub)', border: '1px solid var(--border)' }}
          >
            Aujourd'hui
          </button>
        )}
        {(ui.activePage === 'today' || ui.activePage === 'habits') && (
          <button
            onClick={() => dispatch({ type: 'OPEN_HABIT_FORM' })}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors duration-150"
            style={{
              color: 'var(--accent)',
              border: '1px solid var(--accent)',
              backgroundColor: 'transparent',
            }}
            onMouseEnter={e => {
              ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(94,106,210,0.08)'
            }}
            onMouseLeave={e => {
              ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'
            }}
          >
            <Plus size={13} />
            Nouvelle habitude
          </button>
        )}
        {ui.activePage === 'categories' && (
          <button
            onClick={() => dispatch({ type: 'OPEN_CATEGORY_FORM' })}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors duration-150"
            style={{
              color: 'var(--accent)',
              border: '1px solid var(--accent)',
              backgroundColor: 'transparent',
            }}
            onMouseEnter={e => {
              ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(94,106,210,0.08)'
            }}
            onMouseLeave={e => {
              ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'
            }}
          >
            <Plus size={13} />
            Nouvelle catégorie
          </button>
        )}
      </div>
    </header>
  )
}
