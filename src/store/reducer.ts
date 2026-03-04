import type { AppState, Action } from '@/types/store'
import type { Habit, HabitLog } from '@/types/habit'
import type { Category } from '@/types/category'
import type { TimerState } from '@/types/timer'
import { todayISO } from '@/lib/dateUtils'

// --- Habits ---
function habitsReducer(state: Habit[], action: Action): Habit[] {
  switch (action.type) {
    case 'ADD_HABIT': {
      const newHabit: Habit = {
        ...action.payload,
        id: crypto.randomUUID(),
        createdAt: todayISO(),
        sortOrder: state.length,
      }
      return [...state, newHabit]
    }
    case 'UPDATE_HABIT':
      return state.map(h => h.id === action.payload.id ? { ...h, ...action.payload } : h)
    case 'ARCHIVE_HABIT':
      return state.map(h => h.id === action.payload.id ? { ...h, archivedAt: todayISO() } : h)
    case 'RESTORE_HABIT':
      return state.map(h => h.id === action.payload.id ? { ...h, archivedAt: undefined } : h)
    default:
      return state
  }
}

// --- Logs ---
function logsReducer(state: HabitLog[], action: Action): HabitLog[] {
  switch (action.type) {
    case 'TOGGLE_LOG': {
      const { habitId, date } = action.payload
      const existing = state.find(l => l.habitId === habitId && l.date === date)
      if (existing) {
        if (existing.completed) {
          return state.filter(l => !(l.habitId === habitId && l.date === date))
        }
        return state.map(l =>
          l.habitId === habitId && l.date === date ? { ...l, completed: true } : l
        )
      }
      return [
        ...state,
        {
          id: crypto.randomUUID(),
          habitId,
          date,
          completed: true,
          loggedAt: new Date().toISOString(),
        },
      ]
    }
    default:
      return state
  }
}

// --- Categories ---
function categoriesReducer(state: Category[], action: Action): Category[] {
  switch (action.type) {
    case 'ADD_CATEGORY': {
      const newCat: Category = {
        ...action.payload,
        id: crypto.randomUUID(),
        sortOrder: state.length,
      }
      return [...state, newCat]
    }
    case 'UPDATE_CATEGORY':
      return state.map(c => c.id === action.payload.id ? { ...c, ...action.payload } : c)
    case 'DELETE_CATEGORY':
      return state.filter(c => c.id !== action.payload.id)
    default:
      return state
  }
}

// --- Timer ---
function handlePhaseComplete(state: TimerState): TimerState {
  const { phase, completedSessions, settings } = state
  if (phase === 'work') {
    const newCount = completedSessions + 1
    const isLongBreak = newCount % settings.longBreakAfter === 0
    const nextPhase = isLongBreak ? ('long-break' as const) : ('short-break' as const)
    const nextDuration = isLongBreak ? settings.longBreakDuration : settings.shortBreakDuration
    return {
      ...state,
      phase: nextPhase,
      status: settings.autoStartBreaks ? 'running' : 'finished',
      secondsRemaining: nextDuration,
      completedSessions: newCount,
    }
  }
  return {
    ...state,
    phase: 'work',
    status: settings.autoStartWork ? 'running' : 'finished',
    secondsRemaining: settings.workDuration,
  }
}

function getPhaseTotal(state: TimerState): number {
  switch (state.phase) {
    case 'work': return state.settings.workDuration
    case 'short-break': return state.settings.shortBreakDuration
    case 'long-break': return state.settings.longBreakDuration
  }
}

function timerReducer(state: TimerState, action: Action): TimerState {
  switch (action.type) {
    case 'TIMER_START':
      return { ...state, status: 'running' }
    case 'TIMER_PAUSE':
      return { ...state, status: 'paused' }
    case 'TIMER_RESET':
      return {
        ...state,
        status: 'idle',
        phase: 'work',
        secondsRemaining: state.settings.workDuration,
        completedSessions: 0,
      }
    case 'TIMER_TICK': {
      if (state.status !== 'running') return state
      const next = state.secondsRemaining - 1
      if (next > 0) return { ...state, secondsRemaining: next }
      return handlePhaseComplete(state)
    }
    case 'TIMER_SKIP_PHASE':
      return handlePhaseComplete({ ...state, secondsRemaining: 0 })
    case 'TIMER_LINK_HABIT':
      return { ...state, linkedHabitId: action.payload.habitId }
    case 'TIMER_UPDATE_SETTINGS': {
      const newSettings = { ...state.settings, ...action.payload }
      return {
        ...state,
        settings: newSettings,
        secondsRemaining: state.status === 'idle' ? newSettings.workDuration : state.secondsRemaining,
      }
    }
    default:
      return state
  }
}

// --- UI ---
function uiReducer(state: AppState['ui'], action: Action): AppState['ui'] {
  switch (action.type) {
    case 'NAVIGATE':
      return { ...state, activePage: action.payload.page }
    case 'SET_SELECTED_DATE':
      return { ...state, selectedDate: action.payload.date }
    case 'OPEN_HABIT_FORM':
      return {
        ...state,
        habitFormOpen: true,
        editingHabitId: action.payload?.habitId ?? null,
      }
    case 'CLOSE_HABIT_FORM':
      return { ...state, habitFormOpen: false, editingHabitId: null }
    case 'OPEN_CATEGORY_FORM':
      return {
        ...state,
        categoryFormOpen: true,
        editingCategoryId: action.payload?.categoryId ?? null,
      }
    case 'CLOSE_CATEGORY_FORM':
      return { ...state, categoryFormOpen: false, editingCategoryId: null }
    default:
      return state
  }
}

// --- Root ---
export function rootReducer(state: AppState, action: Action): AppState {
  return {
    habits: habitsReducer(state.habits, action),
    logs: logsReducer(state.logs, action),
    categories: categoriesReducer(state.categories, action),
    timer: timerReducer(state.timer, action),
    ui: uiReducer(state.ui, action),
  }
}

export function getPhaseTotal2(state: TimerState) {
  return getPhaseTotal(state)
}
