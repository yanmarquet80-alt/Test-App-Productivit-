import { Pencil, Archive, RotateCcw } from 'lucide-react'
import { useAppDispatch } from '@/store/AppContext'
import { CategoryBadge } from '@/components/categories/CategoryBadge'
import { computeStreak } from '@/lib/streakEngine'
import { todayISO } from '@/lib/dateUtils'
import type { Habit, HabitLog } from '@/types/habit'
import { Flame } from 'lucide-react'

const TYPE_LABELS = { boolean: 'Oui/Non', duration: 'Durée', count: 'Nombre' }

interface Props {
  habit: Habit
  logs: HabitLog[]
  archived?: boolean
}

export function HabitManageCard({ habit, logs, archived = false }: Props) {
  const dispatch = useAppDispatch()
  const streak = computeStreak(habit.id, logs, todayISO())

  return (
    <div
      className="flex items-center gap-4 px-4 py-3 rounded-lg border"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
        opacity: archived ? 0.6 : 1,
      }}
    >
      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: habit.color }} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>{habit.name}</p>
        <div className="flex items-center gap-3 mt-0.5">
          <CategoryBadge categoryId={habit.categoryId} size="xs" />
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{TYPE_LABELS[habit.type]}</span>
          {habit.goalValue && (
            <span className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
              {habit.goalValue} {habit.goalUnit}
            </span>
          )}
        </div>
      </div>

      {!archived && streak.current > 0 && (
        <div className="flex items-center gap-1">
          <Flame size={11} style={{ color: '#F59E0B' }} />
          <span className="text-xs" style={{ color: 'var(--text-sub)', fontFamily: 'JetBrains Mono, monospace' }}>
            {streak.current}
          </span>
        </div>
      )}

      <div className="flex items-center gap-1">
        {!archived && (
          <button
            onClick={() => dispatch({ type: 'OPEN_HABIT_FORM', payload: { habitId: habit.id } })}
            className="p-1.5 rounded transition-colors duration-150"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-sub)'; (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--surface-hover)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)'; (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent' }}
            title="Modifier"
          >
            <Pencil size={13} />
          </button>
        )}
        <button
          onClick={() =>
            dispatch({
              type: archived ? 'RESTORE_HABIT' : 'ARCHIVE_HABIT',
              payload: { id: habit.id },
            })
          }
          className="p-1.5 rounded transition-colors duration-150"
          style={{ color: 'var(--text-muted)' }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-sub)'; (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--surface-hover)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)'; (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent' }}
          title={archived ? 'Restaurer' : 'Archiver'}
        >
          {archived ? <RotateCcw size={13} /> : <Archive size={13} />}
        </button>
      </div>
    </div>
  )
}
