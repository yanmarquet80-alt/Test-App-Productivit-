import { useMemo, useState } from 'react'
import { ChevronDown, ChevronRight, Flame, TrendingUp } from 'lucide-react'
import { useAppState } from '@/store/AppContext'
import { HabitManageCard } from '@/components/habits/HabitManageCard'
import { HabitForm } from '@/components/habits/HabitForm'
import { selectActiveHabits, selectArchivedHabits } from '@/store/selectors'
import { computeStreak, computeCompletionRate } from '@/lib/streakEngine'
import { todayISO, subtractDays } from '@/lib/dateUtils'

export function HabitsPage() {
  const { habits, logs, categories } = useAppState()
  const [showArchived, setShowArchived] = useState(false)

  const active = useMemo(() => selectActiveHabits(habits), [habits])
  const archived = useMemo(() => selectArchivedHabits(habits), [habits])
  const today = todayISO()

  const last7 = useMemo(
    () => Array.from({ length: 7 }, (_, i) => subtractDays(today, 6 - i)),
    [today]
  )

  // Global stats
  const totalStreak = useMemo(
    () => active.reduce((sum, h) => sum + computeStreak(h.id, logs, today).current, 0),
    [active, logs, today]
  )
  const avgRate = useMemo(() => {
    if (active.length === 0) return 0
    return Math.round(active.reduce((sum, h) => sum + computeCompletionRate(h.id, logs, last7), 0) / active.length)
  }, [active, logs, last7])

  return (
    <div className="p-8 w-full flex flex-col gap-6">
      {/* Summary row */}
      {active.length > 0 && (
        <div className="flex gap-4">
          <div
            className="flex-1 px-5 py-4 rounded-lg border flex items-center gap-3"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <TrendingUp size={16} style={{ color: 'var(--text-muted)' }} />
            <div>
              <p className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Actives</p>
              <p className="text-2xl font-bold" style={{ color: 'var(--text)', fontFamily: 'JetBrains Mono, monospace' }}>{active.length}</p>
            </div>
          </div>
          <div
            className="flex-1 px-5 py-4 rounded-lg border flex items-center gap-3"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <Flame size={16} style={{ color: '#F59E0B' }} />
            <div>
              <p className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Streaks cumulés</p>
              <p className="text-2xl font-bold" style={{ color: 'var(--text)', fontFamily: 'JetBrains Mono, monospace' }}>{totalStreak}</p>
            </div>
          </div>
          <div
            className="flex-1 px-5 py-4 rounded-lg border flex items-center gap-3"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>%</span>
            <div>
              <p className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Taux 7 jours</p>
              <p className="text-2xl font-bold" style={{ color: 'var(--text)', fontFamily: 'JetBrains Mono, monospace' }}>{avgRate}%</p>
            </div>
          </div>
        </div>
      )}

      {/* Active habits — vertical list */}
      {active.length === 0 ? (
        <p className="text-sm py-12 text-center" style={{ color: 'var(--text-muted)' }}>
          Aucune habitude active — créez-en une depuis le bouton en haut à droite.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {active.map(h => {
            const cat = categories.find(c => c.id === h.categoryId)
            const streak = computeStreak(h.id, logs, today)
            const rate = computeCompletionRate(h.id, logs, last7)
            return (
              <div key={h.id} className="flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <HabitManageCard habit={h} logs={logs} />
                </div>
                {/* Inline 7-day mini bar */}
                <div className="hidden md:flex items-center gap-1.5 flex-shrink-0">
                  {last7.map(date => {
                    const done = logs.some(l => l.habitId === h.id && l.date === date && l.completed)
                    return (
                      <span
                        key={date}
                        className="w-2 h-6 rounded-sm"
                        style={{ backgroundColor: done ? (cat?.color ?? 'var(--accent)') : 'var(--border)' }}
                        title={date}
                      />
                    )
                  })}
                  <span
                    className="text-xs ml-1 w-8 text-right flex-shrink-0"
                    style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    {rate}%
                  </span>
                </div>
                {/* Streak */}
                {streak.current > 0 && (
                  <div className="hidden md:flex items-center gap-1 flex-shrink-0 w-12 justify-end">
                    <Flame size={11} style={{ color: '#F59E0B' }} />
                    <span className="text-xs" style={{ color: 'var(--text-sub)', fontFamily: 'JetBrains Mono, monospace' }}>
                      {streak.current}j
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Archived */}
      {archived.length > 0 && (
        <div>
          <button
            onClick={() => setShowArchived(!showArchived)}
            className="flex items-center gap-2 text-xs mb-3 transition-colors duration-150"
            style={{ color: 'var(--text-muted)' }}
          >
            {showArchived ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            Archivées ({archived.length})
          </button>
          {showArchived && (
            <div className="flex flex-col gap-2">
              {archived.map(h => <HabitManageCard key={h.id} habit={h} logs={logs} archived />)}
            </div>
          )}
        </div>
      )}

      <HabitForm />
    </div>
  )
}
