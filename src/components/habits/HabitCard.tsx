import { Flame } from 'lucide-react'
import { useAppState, useAppDispatch } from '@/store/AppContext'
import { CategoryBadge } from '@/components/categories/CategoryBadge'
import { HabitDayCell } from './HabitDayCell'
import { computeStreak } from '@/lib/streakEngine'
import { getWeekDates, todayISO } from '@/lib/dateUtils'
import { cn } from '@/lib/utils'
import type { Habit } from '@/types/habit'

interface Props {
  habit: Habit
  selectedDate: string
  isCompleted: boolean
}

export function HabitCard({ habit, selectedDate, isCompleted }: Props) {
  const { logs } = useAppState()
  const dispatch = useAppDispatch()
  const streak = computeStreak(habit.id, logs, todayISO())
  const weekDates = getWeekDates(selectedDate)

  const toggle = (date: string) => {
    dispatch({ type: 'TOGGLE_LOG', payload: { habitId: habit.id, date } })
  }

  return (
    <div
      className={cn(
        'flex items-center gap-4 px-4 py-3 rounded-lg border transition-colors duration-150',
        'group'
      )}
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
      onMouseEnter={e => {
        ;(e.currentTarget as HTMLDivElement).style.borderColor = 'var(--muted)'
      }}
      onMouseLeave={e => {
        ;(e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'
      }}
    >
      {/* Checkbox for selected date */}
      <button
        onClick={() => toggle(selectedDate)}
        className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center transition-all duration-150"
        style={{
          backgroundColor: isCompleted ? habit.color : 'transparent',
          border: isCompleted ? 'none' : `1px solid var(--muted)`,
        }}
        onMouseEnter={e => {
          if (!isCompleted) {
            ;(e.currentTarget as HTMLButtonElement).style.borderColor = habit.color
          }
        }}
        onMouseLeave={e => {
          if (!isCompleted) {
            ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--muted)'
          }
        }}
      >
        {isCompleted && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Name + category */}
      <div className="flex-1 min-w-0">
        <p
          className={cn('text-sm font-medium truncate transition-colors duration-150', isCompleted && 'line-through')}
          style={{ color: isCompleted ? 'var(--text-muted)' : 'var(--text)' }}
        >
          {habit.name}
        </p>
        <CategoryBadge categoryId={habit.categoryId} size="xs" />
      </div>

      {/* Weekly grid */}
      <div className="hidden sm:flex items-center gap-1">
        {weekDates.map(date => (
          <HabitDayCell
            key={date}
            date={date}
            color={habit.color}
            completed={logs.some(l => l.habitId === habit.id && l.date === date && l.completed)}
            onToggle={() => toggle(date)}
          />
        ))}
      </div>

      {/* Streak */}
      {streak.current > 0 && (
        <div className="flex items-center gap-1 flex-shrink-0">
          <Flame size={12} style={{ color: '#F59E0B' }} />
          <span
            className="text-xs font-medium"
            style={{ color: 'var(--text-sub)', fontFamily: 'JetBrains Mono, monospace' }}
          >
            {streak.current}
          </span>
        </div>
      )}

    </div>
  )
}
