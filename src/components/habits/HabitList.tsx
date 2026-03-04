import { useMemo } from 'react'
import { useAppState } from '@/store/AppContext'
import { HabitCard } from './HabitCard'
import {
  selectActiveHabits,
  selectCompletedHabitIds,
  selectHabitsByCategory,
} from '@/store/selectors'

interface Props {
  selectedDate: string
}

export function HabitList({ selectedDate }: Props) {
  const { habits, logs, categories } = useAppState()

  const activeHabits = useMemo(() => selectActiveHabits(habits), [habits])
  const completedIds = useMemo(() => selectCompletedHabitIds(logs, selectedDate), [logs, selectedDate])
  const byCategory = useMemo(() => selectHabitsByCategory(activeHabits), [activeHabits])

  const sortedCategories = useMemo(
    () => categories.filter(c => byCategory.has(c.id)).sort((a, b) => a.sortOrder - b.sortOrder),
    [categories, byCategory]
  )

  if (activeHabits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Aucune habitude — commencez par en créer une.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      {sortedCategories.map(cat => {
        const catHabits = byCategory.get(cat.id) ?? []
        return (
          <div key={cat.id}>
            <div
              className="flex items-center gap-2 mb-3 pb-2 border-b"
              style={{ borderColor: 'var(--border)' }}
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: cat.color }}
              />
              <span
                className="text-xs font-medium uppercase tracking-widest"
                style={{ color: 'var(--text-muted)' }}
              >
                {cat.name}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {catHabits.map(habit => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  selectedDate={selectedDate}
                  isCompleted={completedIds.has(habit.id)}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
