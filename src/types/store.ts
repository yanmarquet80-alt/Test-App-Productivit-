import type { Habit, HabitLog } from './habit'
import type { Category } from './category'
import type { TimerState, TimerSettings } from './timer'

export type Page = 'today' | 'stats' | 'habits' | 'categories' | 'timer'

export interface UIState {
  selectedDate: string
  activePage: Page
  habitFormOpen: boolean
  editingHabitId: string | null
  categoryFormOpen: boolean
  editingCategoryId: string | null
}

export interface AppState {
  habits: Habit[]
  logs: HabitLog[]
  categories: Category[]
  timer: TimerState
  ui: UIState
}

export type Action =
  | { type: 'ADD_HABIT'; payload: Omit<Habit, 'id' | 'createdAt' | 'sortOrder'> }
  | { type: 'UPDATE_HABIT'; payload: Partial<Habit> & { id: string } }
  | { type: 'ARCHIVE_HABIT'; payload: { id: string } }
  | { type: 'RESTORE_HABIT'; payload: { id: string } }
  | { type: 'TOGGLE_LOG'; payload: { habitId: string; date: string } }
  | { type: 'ADD_CATEGORY'; payload: Omit<Category, 'id' | 'sortOrder'> }
  | { type: 'UPDATE_CATEGORY'; payload: Partial<Category> & { id: string } }
  | { type: 'DELETE_CATEGORY'; payload: { id: string } }
  | { type: 'TIMER_START' }
  | { type: 'TIMER_PAUSE' }
  | { type: 'TIMER_RESET' }
  | { type: 'TIMER_TICK' }
  | { type: 'TIMER_SKIP_PHASE' }
  | { type: 'TIMER_LINK_HABIT'; payload: { habitId: string | null } }
  | { type: 'TIMER_UPDATE_SETTINGS'; payload: Partial<TimerSettings> }
  | { type: 'SET_SELECTED_DATE'; payload: { date: string } }
  | { type: 'NAVIGATE'; payload: { page: Page } }
  | { type: 'OPEN_HABIT_FORM'; payload?: { habitId: string } }
  | { type: 'CLOSE_HABIT_FORM' }
  | { type: 'OPEN_CATEGORY_FORM'; payload?: { categoryId: string } }
  | { type: 'CLOSE_CATEGORY_FORM' }
