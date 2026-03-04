export type HabitType = 'boolean' | 'duration' | 'count'

export interface Habit {
  id: string
  name: string
  categoryId: string
  type: HabitType
  goalValue?: number
  goalUnit?: string
  color: string
  createdAt: string
  archivedAt?: string
  sortOrder: number
}

export interface HabitLog {
  id: string
  habitId: string
  date: string
  completed: boolean
  value?: number
  loggedAt: string
}

export interface Streak {
  habitId: string
  current: number
  longest: number
  lastCompletedDate: string | null
}
