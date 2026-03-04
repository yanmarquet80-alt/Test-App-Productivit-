import type { AppState } from '@/types/store'
import { DEFAULT_CATEGORIES } from '@/types/category'
import { todayISO, subtractDays } from '@/lib/dateUtils'

const today = todayISO()

export const initialState: AppState = {
  categories: DEFAULT_CATEGORIES,
  habits: [
    {
      id: 'h1',
      name: 'Méditation',
      categoryId: 'sante',
      type: 'duration',
      goalValue: 10,
      goalUnit: 'min',
      color: '#22C55E',
      createdAt: subtractDays(today, 14),
      sortOrder: 0,
    },
    {
      id: 'h2',
      name: 'Lecture',
      categoryId: 'perso',
      type: 'duration',
      goalValue: 30,
      goalUnit: 'min',
      color: '#F59E0B',
      createdAt: subtractDays(today, 14),
      sortOrder: 1,
    },
    {
      id: 'h3',
      name: 'Sport',
      categoryId: 'sport',
      type: 'boolean',
      color: '#EF4444',
      createdAt: subtractDays(today, 14),
      sortOrder: 2,
    },
    {
      id: 'h4',
      name: 'Deep work',
      categoryId: 'travail',
      type: 'duration',
      goalValue: 90,
      goalUnit: 'min',
      color: '#5E6AD2',
      createdAt: subtractDays(today, 14),
      sortOrder: 3,
    },
    {
      id: 'h5',
      name: 'Journaling',
      categoryId: 'perso',
      type: 'boolean',
      color: '#F59E0B',
      createdAt: subtractDays(today, 10),
      sortOrder: 4,
    },
  ],
  logs: generateSeedLogs(today),
  timer: {
    phase: 'work',
    status: 'idle',
    secondsRemaining: 25 * 60,
    completedSessions: 0,
    linkedHabitId: null,
    settings: {
      workDuration: 25 * 60,
      shortBreakDuration: 5 * 60,
      longBreakDuration: 15 * 60,
      longBreakAfter: 4,
      autoStartBreaks: false,
      autoStartWork: false,
    },
  },
  ui: {
    selectedDate: today,
    activePage: 'today',
    habitFormOpen: false,
    editingHabitId: null,
    categoryFormOpen: false,
    editingCategoryId: null,
  },
}

function generateSeedLogs(today: string) {
  const habitIds = ['h1', 'h2', 'h3', 'h4', 'h5']
  // Completion patterns per habit (1=done, 0=not done) for last 14 days
  const patterns: Record<string, number[]> = {
    h1: [1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
    h2: [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0],
    h3: [0, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0],
    h4: [1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1],
    h5: [0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1],
  }
  const logs = []
  for (const habitId of habitIds) {
    const pattern = patterns[habitId] ?? []
    for (let i = 0; i < 14; i++) {
      const date = subtractDays(today, 13 - i)
      if (pattern[i] === 1) {
        logs.push({
          id: `log-${habitId}-${i}`,
          habitId,
          date,
          completed: true,
          loggedAt: date + 'T09:00:00.000Z',
        })
      }
    }
  }
  return logs
}
