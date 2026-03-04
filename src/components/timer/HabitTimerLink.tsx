import { useMemo } from 'react'
import { Link } from 'lucide-react'
import { useAppState, useAppDispatch } from '@/store/AppContext'
import { selectActiveHabits } from '@/store/selectors'

export function HabitTimerLink() {
  const { habits, timer } = useAppState()
  const dispatch = useAppDispatch()
  const active = useMemo(() => selectActiveHabits(habits), [habits])
  const durationHabits = active.filter(h => h.type === 'duration')

  return (
    <div className="flex items-center gap-2">
      <Link size={12} style={{ color: 'var(--text-muted)' }} />
      <select
        value={timer.linkedHabitId ?? ''}
        onChange={e =>
          dispatch({
            type: 'TIMER_LINK_HABIT',
            payload: { habitId: e.target.value || null },
          })
        }
        className="text-xs rounded-lg px-2 py-1.5 outline-none appearance-none"
        style={{
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          color: timer.linkedHabitId ? 'var(--text)' : 'var(--text-muted)',
        }}
      >
        <option value="">Lier à une habitude...</option>
        {durationHabits.map(h => (
          <option key={h.id} value={h.id}>{h.name}</option>
        ))}
      </select>
    </div>
  )
}
