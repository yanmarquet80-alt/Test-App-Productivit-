import { cn } from '@/lib/utils'
import { getDayLabel, isToday, isFuture } from '@/lib/dateUtils'

interface Props {
  date: string
  completed: boolean
  color: string
  onToggle: () => void
}

export function HabitDayCell({ date, completed, color, onToggle }: Props) {
  const future = isFuture(date)
  const today = isToday(date)

  return (
    <button
      onClick={() => !future && onToggle()}
      disabled={future}
      title={date}
      className={cn(
        'flex flex-col items-center gap-1 py-1 w-full transition-opacity duration-150',
        future ? 'opacity-25 cursor-not-allowed' : 'cursor-pointer'
      )}
    >
      <span
        className="text-xs font-medium"
        style={{ color: today ? 'var(--text)' : 'var(--text-muted)', fontSize: 10 }}
      >
        {getDayLabel(date)}
      </span>
      <span
        className="w-5 h-5 rounded-full flex-shrink-0 transition-all duration-150"
        style={{
          backgroundColor: completed ? color : 'var(--surface)',
          border: completed ? 'none' : `1px solid ${today ? 'var(--text-sub)' : 'var(--border)'}`,
        }}
      />
    </button>
  )
}
