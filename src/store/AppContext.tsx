import { createContext, useContext, useReducer, useEffect, type ReactNode, type Dispatch } from 'react'
import type { AppState, Action } from '@/types/store'
import { rootReducer } from './reducer'
import { initialState } from './initialState'

const STORAGE_KEY = 'habittracker_v1'

const AppStateContext = createContext<AppState>(initialState)
const AppDispatchContext = createContext<Dispatch<Action>>(() => {})

function loadFromStorage(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialState
    const parsed = JSON.parse(raw) as Partial<AppState>
    return {
      ...initialState,
      habits: parsed.habits ?? initialState.habits,
      logs: parsed.logs ?? initialState.logs,
      categories: parsed.categories ?? initialState.categories,
      timer: initialState.timer,
      ui: { ...initialState.ui, ...(parsed.ui ?? {}) },
    }
  } catch {
    return initialState
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(rootReducer, undefined, loadFromStorage)

  useEffect(() => {
    const { timer: _timer, ...persistable } = state
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable))
  }, [state])

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  )
}

export const useAppState = () => useContext(AppStateContext)
export const useAppDispatch = () => useContext(AppDispatchContext)
