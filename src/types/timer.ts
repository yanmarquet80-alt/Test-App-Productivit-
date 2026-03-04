export type PomodoroPhase = 'work' | 'short-break' | 'long-break'
export type TimerStatus = 'idle' | 'running' | 'paused' | 'finished'

export interface TimerSettings {
  workDuration: number
  shortBreakDuration: number
  longBreakDuration: number
  longBreakAfter: number
  autoStartBreaks: boolean
  autoStartWork: boolean
}

export interface TimerState {
  phase: PomodoroPhase
  status: TimerStatus
  secondsRemaining: number
  completedSessions: number
  linkedHabitId: string | null
  settings: TimerSettings
}
