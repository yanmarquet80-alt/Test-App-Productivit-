import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react'
import { useAppState, useAppDispatch } from '@/store/AppContext'
import { getPhaseTotal2 } from '@/store/reducer'
import { useMemo } from 'react'

const RADIUS = 44
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const PHASE_LABELS: Record<string, string> = {
  work: 'Travail',
  'short-break': 'Pause courte',
  'long-break': 'Pause longue',
}

export function MiniPomodoro() {
  const { timer, habits } = useAppState()
  const dispatch = useAppDispatch()
  const totalSeconds = useMemo(() => getPhaseTotal2(timer), [timer])

  const progress = totalSeconds > 0 ? timer.secondsRemaining / totalSeconds : 1
  const dashOffset = CIRCUMFERENCE * (1 - progress)
  const minutes = Math.floor(timer.secondsRemaining / 60).toString().padStart(2, '0')
  const seconds = (timer.secondsRemaining % 60).toString().padStart(2, '0')
  const isRunning = timer.status === 'running'
  const isIdle = timer.status === 'idle'

  const linkedHabit = habits.find(h => h.id === timer.linkedHabitId)
  const ringColor = linkedHabit?.color ?? 'var(--accent)'

  const sessionDots = Array.from(
    { length: timer.settings.longBreakAfter },
    (_, i) => i < timer.completedSessions % timer.settings.longBreakAfter
  )

  const activeHabits = habits.filter(h => !h.archivedAt && h.type === 'duration')

  return (
    <div
      className="p-5 rounded-lg border flex flex-col gap-4"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>
          Pomodoro
        </span>
        <span
          className="text-xs"
          style={{ color: timer.phase === 'work' ? 'var(--accent)' : 'var(--text-muted)' }}
        >
          {PHASE_LABELS[timer.phase]}
        </span>
      </div>

      {/* Ring + time */}
      <div className="flex items-center gap-5">
        <div className="relative flex items-center justify-center flex-shrink-0" style={{ width: 100, height: 100 }}>
          <svg width="100" height="100" style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
            <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="var(--border)" strokeWidth="4" />
            <circle
              cx="50" cy="50" r={RADIUS}
              fill="none"
              stroke={ringColor}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              style={{ transition: isRunning ? 'stroke-dashoffset 1s linear' : 'stroke-dashoffset 0.3s ease' }}
            />
          </svg>
          <span
            className="text-lg font-medium z-10"
            style={{ color: 'var(--text)', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '-0.02em' }}
          >
            {minutes}:{seconds}
          </span>
        </div>

        {/* Controls + dots */}
        <div className="flex flex-col gap-3 flex-1">
          {/* Session dots */}
          <div className="flex gap-1.5">
            {sessionDots.map((filled, i) => (
              <span
                key={i}
                className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                style={{ backgroundColor: filled ? 'var(--accent)' : 'var(--border)' }}
              />
            ))}
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => dispatch({ type: 'TIMER_RESET' })}
              className="p-1.5 rounded transition-colors duration-150"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--surface-hover)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-sub)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)' }}
              title="Réinitialiser"
            >
              <RotateCcw size={13} />
            </button>

            <button
              onClick={() => dispatch({ type: isRunning ? 'TIMER_PAUSE' : 'TIMER_START' })}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150"
              style={{
                backgroundColor: isRunning ? 'rgba(94,106,210,0.15)' : 'var(--accent)',
                border: isRunning ? '1px solid var(--accent)' : 'none',
                color: isRunning ? 'var(--accent)' : '#fff',
              }}
            >
              {isRunning
                ? <Pause size={13} />
                : <Play size={13} style={{ marginLeft: 1 }} />}
            </button>

            <button
              onClick={() => dispatch({ type: 'TIMER_SKIP_PHASE' })}
              disabled={isIdle}
              className="p-1.5 rounded transition-colors duration-150 disabled:opacity-30"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => { if (!isIdle) { (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--surface-hover)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-sub)' } }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)' }}
              title="Passer"
            >
              <SkipForward size={13} />
            </button>
          </div>

          {/* Status */}
          {timer.status === 'finished' && (
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {timer.phase === 'work' ? 'Session terminée !' : 'Pause terminée !'}
            </p>
          )}
        </div>
      </div>

      {/* Habit link */}
      {activeHabits.length > 0 && (
        <select
          value={timer.linkedHabitId ?? ''}
          onChange={e => dispatch({ type: 'TIMER_LINK_HABIT', payload: { habitId: e.target.value || null } })}
          className="w-full text-xs rounded-lg px-2.5 py-1.5 outline-none appearance-none"
          style={{
            backgroundColor: 'var(--bg)',
            border: '1px solid var(--border)',
            color: timer.linkedHabitId ? 'var(--text)' : 'var(--text-muted)',
          }}
        >
          <option value="">Lier à une habitude...</option>
          {activeHabits.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
        </select>
      )}
    </div>
  )
}
