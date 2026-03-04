export const toISODate = (d: Date): string => d.toISOString().slice(0, 10)

export const todayISO = (): string => toISODate(new Date())

export const subtractDays = (iso: string, n: number): string => {
  const d = new Date(iso + 'T00:00:00')
  d.setDate(d.getDate() - n)
  return toISODate(d)
}

export const addDays = (iso: string, n: number): string => {
  const d = new Date(iso + 'T00:00:00')
  d.setDate(d.getDate() + n)
  return toISODate(d)
}

const getMondayOf = (iso: string): string => {
  const d = new Date(iso + 'T00:00:00')
  const day = d.getDay()
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  return toISODate(d)
}

export const getWeekDates = (anchor: string): string[] =>
  Array.from({ length: 7 }, (_, i) => addDays(getMondayOf(anchor), i))

export const formatDisplayDate = (iso: string): string => {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export const formatShortDate = (iso: string): string => {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

export const getDayLabel = (iso: string): string => {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('fr-FR', { weekday: 'short' }).slice(0, 2).toUpperCase()
}

export const isToday = (iso: string): boolean => iso === todayISO()

export const isFuture = (iso: string): boolean => iso > todayISO()

export const getLast30Days = (): string[] =>
  Array.from({ length: 30 }, (_, i) => subtractDays(todayISO(), 29 - i))
