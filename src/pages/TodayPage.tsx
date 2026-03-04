import { useAppState } from '@/store/AppContext'
import { HabitList } from '@/components/habits/HabitList'
import { HabitForm } from '@/components/habits/HabitForm'
import { MiniPomodoro } from '@/components/timer/MiniPomodoro'
import { useMemo } from 'react'
import { selectActiveHabits, selectCompletedHabitIds } from '@/store/selectors'
import { Flame } from 'lucide-react'
import { computeStreak } from '@/lib/streakEngine'
import { todayISO } from '@/lib/dateUtils'

export function TodayPage() {
  const { ui, habits, logs } = useAppState()
  const active = useMemo(() => selectActiveHabits(habits), [habits])
  const completed = useMemo(() => selectCompletedHabitIds(logs, ui.selectedDate), [logs, ui.selectedDate])

  const rate = active.length > 0 ? Math.round((completed.size / active.length) * 100) : 0
  const today = todayISO()

  const topStreaks = useMemo(() =>
    active
      .map(h => ({ habit: h, streak: computeStreak(h.id, logs, today) }))
      .filter(x => x.streak.current > 0)
      .sort((a, b) => b.streak.current - a.streak.current)
      .slice(0, 5),
    [active, logs, today]
  )

  return (
    <div className="flex gap-6 p-8 h-full min-h-0">
      {/* Main: habit list */}
      <div className="flex-1 min-w-0 flex flex-col gap-6">
        {active.length > 0 && (
          <div className="flex items-center gap-4">
            <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${rate}%`, backgroundColor: 'var(--accent)' }}
              />
            </div>
            <span
              className="text-xs flex-shrink-0"
              style={{ color: 'var(--text-sub)', fontFamily: 'JetBrains Mono, monospace' }}
            >
              {completed.size}/{active.length}
            </span>
          </div>
        )}
        <HabitList selectedDate={ui.selectedDate} />
      </div>

      {/* Right sidebar */}
      <aside className="w-72 flex-shrink-0 flex flex-col gap-4">
        {/* Progression */}
        <div
          className="p-5 rounded-lg border flex flex-col gap-3"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <span className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>
            Progression du jour
          </span>
          <div className="flex items-end gap-2">
            <span
              className="text-4xl font-bold leading-none"
              style={{ color: 'var(--text)', fontFamily: 'JetBrains Mono, monospace' }}
            >
              {rate}
            </span>
            <span className="text-lg pb-0.5" style={{ color: 'var(--text-sub)', fontFamily: 'JetBrains Mono, monospace' }}>%</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${rate}%`, backgroundColor: rate >= 80 ? 'var(--success)' : 'var(--accent)' }}
            />
          </div>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {completed.size} sur {active.length} habitude{active.length !== 1 ? 's' : ''} complétée{completed.size !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Pomodoro intégré */}
        <MiniPomodoro />

        {/* Top streaks */}
        {topStreaks.length > 0 && (
          <div
            className="p-5 rounded-lg border flex flex-col gap-3"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <span className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>
              Meilleurs streaks
            </span>
            <div className="flex flex-col gap-2">
              {topStreaks.map(({ habit, streak }) => (
                <div key={habit.id} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: habit.color }} />
                  <span className="text-xs flex-1 truncate" style={{ color: 'var(--text-sub)' }}>{habit.name}</span>
                  <div className="flex items-center gap-1">
                    <Flame size={11} style={{ color: '#F59E0B' }} />
                    <span className="text-xs" style={{ color: 'var(--text)', fontFamily: 'JetBrains Mono, monospace' }}>
                      {streak.current}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      <HabitForm />
    </div>
  )
}
