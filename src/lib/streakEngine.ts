import type { HabitLog, Streak } from '@/types/habit'
import { subtractDays, addDays, todayISO } from './dateUtils'

export function computeStreak(
  habitId: string,
  allLogs: HabitLog[],
  today: string = todayISO()
): Streak {
  const completedDates = allLogs
    .filter(l => l.habitId === habitId && l.completed)
    .map(l => l.date)
    .sort()

  if (completedDates.length === 0) {
    return { habitId, current: 0, longest: 0, lastCompletedDate: null }
  }

  const dateSet = new Set(completedDates)
  const lastDate = completedDates[completedDates.length - 1]

  // Current streak: backward from today or yesterday (grace period)
  const anchor = dateSet.has(today) ? today : subtractDays(today, 1)
  let current = 0
  let cursor = anchor
  while (dateSet.has(cursor)) {
    current++
    cursor = subtractDays(cursor, 1)
  }

  // Longest streak: forward pass
  let longest = 0
  let run = 1
  for (let i = 1; i < completedDates.length; i++) {
    const expected = addDays(completedDates[i - 1], 1)
    if (completedDates[i] === expected) {
      run++
    } else {
      longest = Math.max(longest, run)
      run = 1
    }
  }
  longest = Math.max(longest, run)

  return { habitId, current, longest, lastCompletedDate: lastDate }
}

export function computeCompletionRate(
  habitId: string,
  allLogs: HabitLog[],
  dates: string[]
): number {
  if (dates.length === 0) return 0
  const completed = dates.filter(d =>
    allLogs.some(l => l.habitId === habitId && l.date === d && l.completed)
  ).length
  return Math.round((completed / dates.length) * 100)
}
