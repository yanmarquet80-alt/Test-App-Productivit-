import { useMemo } from 'react'
import { useAppState } from '@/store/AppContext'
import { selectActiveHabits } from '@/store/selectors'
import { subtractDays, todayISO } from '@/lib/dateUtils'

const WEEKS = 12
const CELL = 12
const GAP = 3

export function HabitHeatmap() {
  const { habits, logs } = useAppState()
  const active = useMemo(() => selectActiveHabits(habits), [habits])
  const today = todayISO()

  const dates = useMemo(() => {
    const totalDays = WEEKS * 7
    return Array.from({ length: totalDays }, (_, i) =>
      subtractDays(today, totalDays - 1 - i)
    )
  }, [today])

  const dayLabels = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

  const completionByDate = useMemo(() => {
    const map = new Map<string, number>()
    dates.forEach(date => {
      const done = active.filter(h =>
        logs.some(l => l.habitId === h.id && l.date === date && l.completed)
      ).length
      map.set(date, active.length > 0 ? done / active.length : 0)
    })
    return map
  }, [dates, active, logs])

  const weeks = useMemo(() => {
    const result: string[][] = []
    for (let w = 0; w < WEEKS; w++) {
      result.push(dates.slice(w * 7, w * 7 + 7))
    }
    return result
  }, [dates])

  if (active.length === 0) return null

  return (
    <div>
      <div className="flex items-center gap-2 mb-4 pb-2 border-b" style={{ borderColor: 'var(--border)' }}>
        <span className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>
          Activité — 12 semaines
        </span>
      </div>
      <div className="flex gap-1">
        {/* Day labels */}
        <div className="flex flex-col gap-px mr-1" style={{ gap: GAP }}>
          {dayLabels.map((d, i) => (
            <div
              key={i}
              className="flex items-center justify-end"
              style={{ height: CELL, fontSize: 9, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}
            >
              {i % 2 === 0 ? d : ''}
            </div>
          ))}
        </div>
        {/* Grid */}
        <div className="flex" style={{ gap: GAP }}>
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col" style={{ gap: GAP }}>
              {week.map((date, di) => {
                const ratio = completionByDate.get(date) ?? 0
                const isFuture = date > today
                return (
                  <div
                    key={di}
                    title={`${date}: ${Math.round(ratio * 100)}%`}
                    className="rounded-sm"
                    style={{
                      width: CELL,
                      height: CELL,
                      backgroundColor: isFuture
                        ? 'transparent'
                        : ratio === 0
                        ? 'var(--surface)'
                        : `rgba(94,106,210,${0.15 + ratio * 0.85})`,
                      border: isFuture ? '1px dashed var(--border)' : `1px solid var(--border)`,
                    }}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </div>
      {/* Legend */}
      <div className="flex items-center gap-2 mt-3 justify-end">
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Moins</span>
        {[0, 0.25, 0.5, 0.75, 1].map((v, i) => (
          <div
            key={i}
            className="rounded-sm"
            style={{
              width: CELL,
              height: CELL,
              backgroundColor: v === 0 ? 'var(--surface)' : `rgba(94,106,210,${0.15 + v * 0.85})`,
              border: '1px solid var(--border)',
            }}
          />
        ))}
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Plus</span>
      </div>
    </div>
  )
}
