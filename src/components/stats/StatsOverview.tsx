import { useMemo } from 'react'
import { useAppState } from '@/store/AppContext'
import { selectActiveHabits, selectBestCurrentStreak, selectAvg7DayRate } from '@/store/selectors'
import { Flame, Target, TrendingUp } from 'lucide-react'

interface StatCardProps {
  icon: typeof Flame
  label: string
  value: string | number
  sub?: string
}

function StatCard({ icon: Icon, label, value, sub }: StatCardProps) {
  return (
    <div
      className="p-6 rounded-lg border flex flex-col gap-3"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="flex items-center gap-2">
        <Icon size={14} style={{ color: 'var(--text-sub)' }} />
        <span className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>
          {label}
        </span>
      </div>
      <div>
        <span
          className="text-3xl font-bold"
          style={{ color: 'var(--text)', fontFamily: 'JetBrains Mono, monospace' }}
        >
          {value}
        </span>
        {sub && (
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{sub}</p>
        )}
      </div>
    </div>
  )
}

export function StatsOverview() {
  const { habits, logs } = useAppState()
  const active = useMemo(() => selectActiveHabits(habits), [habits])
  const bestStreak = useMemo(() => selectBestCurrentStreak(active, logs), [active, logs])
  const avg7 = useMemo(() => selectAvg7DayRate(active, logs), [active, logs])

  return (
    <div className="grid grid-cols-3 gap-4">
      <StatCard icon={Target} label="Habitudes actives" value={active.length} sub="en suivi" />
      <StatCard icon={Flame} label="Meilleur streak" value={bestStreak} sub="jours consécutifs" />
      <StatCard icon={TrendingUp} label="Taux 7 jours" value={`${avg7}%`} sub="complétion moyenne" />
    </div>
  )
}
