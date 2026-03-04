export interface Category {
  id: string
  name: string
  color: string
  sortOrder: number
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'sante', name: 'Santé', color: '#22C55E', sortOrder: 0 },
  { id: 'travail', name: 'Travail', color: '#5E6AD2', sortOrder: 1 },
  { id: 'perso', name: 'Perso', color: '#F59E0B', sortOrder: 2 },
  { id: 'sport', name: 'Sport', color: '#EF4444', sortOrder: 3 },
]
