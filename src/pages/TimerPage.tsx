import { useMemo } from 'react'
import { useAppState } from '@/store/AppContext'
import { TimerRing } from '@/components/timer/TimerRing'
import { TimerControls } from '@/components/timer/TimerControls'
import { TimerSettings } from '@/components/timer/TimerSettings'
import { HabitTimerLink } from '@/components/timer/HabitTimerLink'
import { getPhaseTotal2 } from '@/store/reducer'

const PHASE_LABELS: Record<string, string> = {
  work: 'TRAVAIL',
  'short-break': 'PAUSE COURTE',
  'long-break': 'PAUSE LONGUE',
}

export function TimerPage() {
  const { timer, habits } = useAppState()
  const totalSeconds = useMemo(() => getPhaseTotal2(timer), [timer])
  const linkedHabit = habits.find(h => h.id === timer.linkedHabitId)

  const sessionDots = Array.from(
    { length: timer.settings.longBreakAfter },
    (_, i) => i < timer.completedSessions % timer.settings.longBreakAfter
  )

  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col items-center gap-8 py-12">
        {/* Habit link */}
        <HabitTimerLink />

        {/* Phase label */}
        <div className="flex flex-col items-center gap-1.5">
          <span
            className="text-xs font-medium uppercase tracking-widest"
            style={{ color: timer.phase === 'work' ? 'var(--accent)' : 'var(--text-muted)' }}
          >
            {PHASE_LABELS[timer.phase]}
          </span>
          {linkedHabit && (
            <span className="text-xs" style={{ color: 'var(--text-sub)' }}>
              {linkedHabit.name}
            </span>
          )}
        </div>

        {/* Ring */}
        <TimerRing
          secondsRemaining={timer.secondsRemaining}
          totalSeconds={totalSeconds}
          isRunning={timer.status === 'running'}
          color={linkedHabit?.color ?? 'var(--accent)'}
        />

        {/* Session dots */}
        <div className="flex items-center gap-2">
          {sessionDots.map((filled, i) => (
            <span
              key={i}
              className="w-2 h-2 rounded-full transition-colors duration-300"
              style={{ backgroundColor: filled ? 'var(--accent)' : 'var(--border)' }}
            />
          ))}
        </div>

        {/* Controls */}
        <TimerControls />

        {/* Status message */}
        {timer.status === 'finished' && (
          <p className="text-xs text-center" style={{ color: 'var(--text-sub)' }}>
            {timer.phase === 'work'
              ? 'Session terminée — prenez une pause.'
              : 'Pause terminée — retour au travail.'}
          </p>
        )}

        {/* Settings */}
        <TimerSettings />
      </div>
    </div>
  )
}
