import { StatsOverview } from '@/components/stats/StatsOverview'
import { CompletionBarChart } from '@/components/stats/CompletionBarChart'
import { StreakList } from '@/components/stats/StreakCard'
import { HabitHeatmap } from '@/components/stats/HabitHeatmap'

export function StatsPage() {
  return (
    <div className="p-8 flex flex-col gap-6 w-full">
      {/* KPI row */}
      <StatsOverview />

      {/* Charts row: 60/40 split */}
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 380px' }}>
        <div
          className="p-6 rounded-lg border"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <CompletionBarChart />
        </div>
        <div
          className="p-6 rounded-lg border"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <HabitHeatmap />
        </div>
      </div>

      {/* Streak list: full width */}
      <StreakList />
    </div>
  )
}
