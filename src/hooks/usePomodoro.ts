import { useEffect, useRef } from 'react'
import { useAppState, useAppDispatch } from '@/store/AppContext'

export function usePomodoro() {
  const { timer } = useAppState()
  const dispatch = useAppDispatch()
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const prevStatus = useRef(timer.status)
  const prevPhase = useRef(timer.phase)

  useEffect(() => {
    if (timer.status === 'running') {
      intervalRef.current = setInterval(() => {
        dispatch({ type: 'TIMER_TICK' })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [timer.status, dispatch])

  // Notification on phase complete
  useEffect(() => {
    if (timer.status === 'finished' && prevStatus.current === 'running') {
      const msg = prevPhase.current === 'work'
        ? 'Session terminée ! Prenez une pause.'
        : 'Pause terminée ! Retour au travail.'
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Habit Tracker', { body: msg })
      }
    }
    prevStatus.current = timer.status
    prevPhase.current = timer.phase
  }, [timer.status, timer.phase])
}
