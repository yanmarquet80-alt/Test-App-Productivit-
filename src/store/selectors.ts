import type { Habit, HabitLog } from '@/types/habit'
import { computeStreak, computeCompletionRate } from '@/lib/streakEngine'
import { getLast30Days, getWeekDates, subtractDays, todayISO } from '@/lib/dateUtils'

export const selectCompletedHabitIds = (logs: HabitLog[], date: string): Set<string> =>
  new Set(logs.filter(l => l.date === date && l.completed).map(l => l.habitId))

export const selectActiveHabits = (habits: Habit[]): Habit[] =>
  habits.filter(h => !h.archivedAt).sort((a, b) => a.sortOrder - b.sortOrder)

export const selectArchivedHabits = (habits: Habit[]): Habit[] =>
  habits.filter(h => !!h.archivedAt)

export const selectStreaks = (habits: Habit[], logs: HabitLog[], today: string) =>
  habits.map(h => computeStreak(h.id, logs, today))

export const selectBestCurrentStreak = (habits: Habit[], logs: HabitLog[]): number => {
  const today = todayISO()
  return Math.max(0, ...habits.map(h => computeStreak(h.id, logs, today).current))
}

export const selectAvg7DayRate = (habits: Habit[], logs: HabitLog[]): number => {
  const today = todayISO()
  const last7 = Array.from({ length: 7 }, (_, i) => subtractDays(today, 6 - i))
  if (habits.length === 0) return 0
  const total = habits.reduce((sum, h) => sum + computeCompletionRate(h.id, logs, last7), 0)
  return Math.round(total / habits.length)
}

export const selectLast30DaysData = (habits: Habit[], logs: HabitLog[]) => {
  const days = getLast30Days()
  return days.map(date => {
    const completed = habits.filter(h =>
      !h.archivedAt && logs.some(l => l.habitId === h.id && l.date === date && l.completed)
    ).length
    const total = habits.filter(h => !h.archivedAt).length
    return {
      date,
      completed,
      total,
      rate: total > 0 ? Math.round((completed / total) * 100) : 0,
    }
  })
}

export const selectWeeklyGridData = (habits: Habit[], logs: HabitLog[], anchor: string) => {
  const dates = getWeekDates(anchor)
  return habits.filter(h => !h.archivedAt).map(habit => ({
    habit,
    days: dates.map(date => ({
      date,
      completed: logs.some(l => l.habitId === habit.id && l.date === date && l.completed),
    })),
  }))
}

export const selectHabitsByCategory = (habits: Habit[]) => {
  const map = new Map<string, Habit[]>()
  habits.forEach(h => {
    if (!map.has(h.categoryId)) map.set(h.categoryId, [])
    map.get(h.categoryId)!.push(h)
  })
  return map
}
