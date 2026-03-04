import { useMemo } from 'react'
import { Flame } from 'lucide-react'
import { useAppState } from '@/store/AppContext'
import { selectActiveHabits } from '@/store/selectors'
import { computeStreak } from '@/lib/streakEngine'
import { todayISO } from '@/lib/dateUtils'
import { CategoryBadge } from '@/components/categories/CategoryBadge'

export function StreakList() {
  const { habits, logs } = useAppState()
  const active = useMemo(() => selectActiveHabits(habits), [habits])
  const today = todayISO()

  const ranked = useMemo(
    () =>
      active
        .map(h => ({ habit: h, streak: computeStreak(h.id, logs, today) }))
        .sort((a, b) => b.streak.current - a.streak.current),
    [active, logs, today]
  )

  return (
    <div>
      <div
        className="flex items-center gap-2 mb-4 pb-2 border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        <span className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>
          Streaks par habitude
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {ranked.map(({ habit, streak }) => (
          <div
            key={habit.id}
            className="flex items-center gap-4 px-4 py-3 rounded-lg border"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: habit.color }}
            />
            <span className="flex-1 text-sm" style={{ color: 'var(--text)' }}>{habit.name}</span>
            <CategoryBadge categoryId={habit.categoryId} size="xs" />
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Flame size={11} style={{ color: streak.current > 0 ? '#F59E0B' : 'var(--text-muted)' }} />
                <span
                  className="text-xs"
                  style={{ color: streak.current > 0 ? 'var(--text)' : 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {streak.current}
                </span>
              </div>
              <span className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                max {streak.longest}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
