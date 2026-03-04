import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { useAppState } from '@/store/AppContext'
import { selectActiveHabits, selectLast30DaysData } from '@/store/selectors'
import { formatShortDate } from '@/lib/dateUtils'

export function CompletionBarChart() {
  const { habits, logs } = useAppState()
  const active = useMemo(() => selectActiveHabits(habits), [habits])
  const data = useMemo(() => selectLast30DaysData(active, logs), [active, logs])

  const chartData = data.map(d => ({
    date: formatShortDate(d.date),
    rate: d.rate,
    raw: d.date,
  }))

  return (
    <div>
      <div
        className="flex items-center gap-2 mb-4 pb-2 border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        <span className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>
          Complétion — 30 derniers jours
        </span>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={chartData} barSize={6} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
          <XAxis
            dataKey="date"
            tick={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}
            axisLine={false}
            tickLine={false}
            interval={4}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => `${v}%`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              fontSize: 11,
              color: 'var(--text)',
              fontFamily: 'JetBrains Mono, monospace',
            }}
            formatter={(value: number | undefined) => [`${value ?? 0}%`, 'Complétion']}
            cursor={{ fill: 'rgba(255,255,255,0.03)' }}
          />
          <Bar dataKey="rate" radius={[2, 2, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.rate >= 80 ? 'var(--accent)' : entry.rate >= 50 ? 'rgba(94,106,210,0.6)' : 'var(--muted)'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
