import { useState, useEffect } from 'react'
import { todayISO } from '@/lib/dateUtils'

export function useLocalDate(): string {
  const [date, setDate] = useState(todayISO)

  useEffect(() => {
    const checkMidnight = () => {
      const now = todayISO()
      if (now !== date) setDate(now)
    }
    const interval = setInterval(checkMidnight, 60_000)
    return () => clearInterval(interval)
  }, [date])

  return date
}
