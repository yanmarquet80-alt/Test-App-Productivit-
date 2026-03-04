import { useMemo, useState } from 'react'
import { Pencil, ChevronDown, ChevronRight, CheckCircle2, Circle } from 'lucide-react'
import { useAppState, useAppDispatch } from '@/store/AppContext'
import { CategoryForm } from '@/components/categories/CategoryForm'
import { selectActiveHabits, selectCompletedHabitIds } from '@/store/selectors'
import { computeCompletionRate } from '@/lib/streakEngine'
import { todayISO, subtractDays } from '@/lib/dateUtils'

export function CategoriesPage() {
  const { categories, habits, logs } = useAppState()
  const dispatch = useAppDispatch()
  const active = useMemo(() => selectActiveHabits(habits), [habits])
  const todayCompleted = useMemo(() => selectCompletedHabitIds(logs, todayISO()), [logs])
  const [expanded, setExpanded] = useState<Set<string>>(new Set())

  const toggle = (id: string) =>
    setExpanded(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const sorted = [...categories].sort((a, b) => a.sortOrder - b.sortOrder)

  const last7 = useMemo(
    () => Array.from({ length: 7 }, (_, i) => subtractDays(todayISO(), 6 - i)),
    []
  )

  return (
    <div className="p-8 w-full flex flex-col gap-3">
      {sorted.map(cat => {
        const catHabits = active.filter(h => h.categoryId === cat.id)
        const count = catHabits.length
        const isOpen = expanded.has(cat.id)

        // 7-day completion rate for this category
        const rate7 = count > 0
          ? Math.round(
              catHabits.reduce((sum, h) => sum + computeCompletionRate(h.id, logs, last7), 0) / count
            )
          : 0

        // Today: how many done
        const doneToday = catHabits.filter(h => todayCompleted.has(h.id)).length

        return (
          <div
            key={cat.id}
            className="rounded-lg border overflow-hidden"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            {/* Header row */}
            <div className="flex items-center gap-4 px-5 py-4">
              {/* Expand toggle */}
              <button
                onClick={() => count > 0 && toggle(cat.id)}
                className="flex items-center gap-3 flex-1 min-w-0 text-left"
                disabled={count === 0}
              >
                {count > 0
                  ? isOpen
                    ? <ChevronDown size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    : <ChevronRight size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                  : <span className="w-3.5" />
                }
                <span
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: cat.color }}
                />
                <span className="text-sm font-medium flex-1 truncate" style={{ color: 'var(--text)' }}>
                  {cat.name}
                </span>
              </button>

              {/* Stats */}
              <div className="flex items-center gap-6 flex-shrink-0">
                {/* Today progress */}
                <div className="flex flex-col items-end gap-0.5">
                  <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                    Aujourd'hui
                  </span>
                  <span
                    className="text-sm font-medium"
                    style={{ color: 'var(--text)', fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    {count > 0 ? `${doneToday}/${count}` : '—'}
                  </span>
                </div>

                {/* 7-day rate */}
                <div className="flex flex-col items-end gap-1 w-28">
                  <div className="flex items-center justify-between w-full">
                    <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                      7 jours
                    </span>
                    <span
                      className="text-xs font-medium"
                      style={{ color: rate7 >= 70 ? 'var(--success)' : rate7 >= 40 ? 'var(--warning)' : 'var(--text-sub)', fontFamily: 'JetBrains Mono, monospace' }}
                    >
                      {count > 0 ? `${rate7}%` : '—'}
                    </span>
                  </div>
                  {count > 0 && (
                    <div className="w-full h-1 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${rate7}%`,
                          backgroundColor: rate7 >= 70 ? 'var(--success)' : rate7 >= 40 ? 'var(--warning)' : 'var(--danger)',
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Habit count */}
                <div className="flex flex-col items-end gap-0.5">
                  <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                    Habitudes
                  </span>
                  <span
                    className="text-sm font-medium"
                    style={{ color: 'var(--text)', fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    {count}
                  </span>
                </div>

                {/* Edit */}
                <button
                  onClick={() => dispatch({ type: 'OPEN_CATEGORY_FORM', payload: { categoryId: cat.id } })}
                  className="p-1.5 rounded transition-colors duration-150"
                  style={{ color: 'var(--text-muted)' }}
                  onMouseEnter={e => {
                    ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-sub)'
                    ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--surface-hover)'
                  }}
                  onMouseLeave={e => {
                    ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)'
                    ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'
                  }}
                >
                  <Pencil size={13} />
                </button>
              </div>
            </div>

            {/* Expanded: habits list */}
            {isOpen && count > 0 && (
              <div className="border-t" style={{ borderColor: 'var(--border)' }}>
                {catHabits.map((habit, i) => {
                  const done = todayCompleted.has(habit.id)
                  const streak7 = computeCompletionRate(habit.id, logs, last7)
                  return (
                    <div
                      key={habit.id}
                      className="flex items-center gap-4 px-5 py-3"
                      style={{
                        borderTop: i > 0 ? `1px solid var(--border)` : 'none',
                        backgroundColor: 'var(--bg)',
                      }}
                    >
                      {done
                        ? <CheckCircle2 size={15} style={{ color: habit.color, flexShrink: 0 }} />
                        : <Circle size={15} style={{ color: 'var(--muted)', flexShrink: 0 }} />
                      }
                      <span className="text-sm flex-1 truncate" style={{ color: done ? 'var(--text-muted)' : 'var(--text)', textDecoration: done ? 'line-through' : 'none' }}>
                        {habit.name}
                      </span>
                      <span className="text-xs capitalize" style={{ color: 'var(--text-muted)' }}>
                        {habit.type === 'boolean' ? 'Oui/Non' : habit.type === 'duration' ? `${habit.goalValue ?? '?'} min` : `${habit.goalValue ?? '?'} reps`}
                      </span>
                      <div className="flex items-center gap-2 w-24">
                        <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${streak7}%`, backgroundColor: habit.color }}
                          />
                        </div>
                        <span
                          className="text-xs w-7 text-right flex-shrink-0"
                          style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}
                        >
                          {streak7}%
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Empty category */}
            {isOpen && count === 0 && (
              <div className="px-5 py-3 border-t" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Aucune habitude dans cette catégorie.</p>
              </div>
            )}
          </div>
        )
      })}

      <CategoryForm />
    </div>
  )
}
