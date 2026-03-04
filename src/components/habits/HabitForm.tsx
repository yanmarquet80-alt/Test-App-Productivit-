import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { useAppState, useAppDispatch } from '@/store/AppContext'
import type { HabitType } from '@/types/habit'

const COLORS = [
  '#5E6AD2', '#22C55E', '#F59E0B', '#EF4444',
  '#8B5CF6', '#06B6D4', '#EC4899', '#84CC16',
]

export function HabitForm() {
  const { ui, habits, categories } = useAppState()
  const dispatch = useAppDispatch()

  const editing = ui.editingHabitId ? habits.find(h => h.id === ui.editingHabitId) : null

  const [name, setName] = useState('')
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '')
  const [type, setType] = useState<HabitType>('boolean')
  const [goalValue, setGoalValue] = useState('')
  const [color, setColor] = useState(COLORS[0])

  useEffect(() => {
    if (editing) {
      setName(editing.name)
      setCategoryId(editing.categoryId)
      setType(editing.type)
      setGoalValue(editing.goalValue?.toString() ?? '')
      setColor(editing.color)
    } else {
      setName('')
      setCategoryId(categories[0]?.id ?? '')
      setType('boolean')
      setGoalValue('')
      setColor(COLORS[0])
    }
  }, [editing, ui.habitFormOpen, categories])

  const close = () => dispatch({ type: 'CLOSE_HABIT_FORM' })

  const submit = () => {
    if (!name.trim()) return
    const payload = {
      name: name.trim(),
      categoryId,
      type,
      color,
      goalValue: goalValue ? parseInt(goalValue) : undefined,
      goalUnit: type === 'duration' ? 'min' : type === 'count' ? 'reps' : undefined,
    }
    if (editing) {
      dispatch({ type: 'UPDATE_HABIT', payload: { id: editing.id, ...payload } })
    } else {
      dispatch({ type: 'ADD_HABIT', payload })
    }
    close()
  }

  if (!ui.habitFormOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
      onClick={e => { if (e.target === e.currentTarget) close() }}
    >
      <div
        className="w-full max-w-md rounded-lg p-6 flex flex-col gap-5"
        style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>
            {editing ? 'Modifier l\'habitude' : 'Nouvelle habitude'}
          </h2>
          <button onClick={close} style={{ color: 'var(--text-muted)' }}>
            <X size={16} />
          </button>
        </div>

        {/* Name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>
            Nom
          </label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()}
            placeholder="Ex: Méditation"
            autoFocus
            className="w-full px-3 py-2 text-sm rounded-lg outline-none"
            style={{
              backgroundColor: 'var(--bg)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
            onFocus={e => { e.currentTarget.style.borderColor = 'var(--accent)' }}
            onBlur={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
          />
        </div>

        {/* Category */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>
            Catégorie
          </label>
          <select
            value={categoryId}
            onChange={e => setCategoryId(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg outline-none appearance-none"
            style={{
              backgroundColor: 'var(--bg)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          >
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Type */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>
            Type
          </label>
          <div className="flex gap-2">
            {(['boolean', 'duration', 'count'] as HabitType[]).map(t => (
              <button
                key={t}
                onClick={() => setType(t)}
                className="flex-1 py-1.5 text-xs rounded-lg transition-colors duration-150"
                style={{
                  backgroundColor: type === t ? 'rgba(94,106,210,0.15)' : 'var(--bg)',
                  border: `1px solid ${type === t ? 'var(--accent)' : 'var(--border)'}`,
                  color: type === t ? 'var(--accent)' : 'var(--text-sub)',
                }}
              >
                {t === 'boolean' ? 'Oui/Non' : t === 'duration' ? 'Durée' : 'Nombre'}
              </button>
            ))}
          </div>
        </div>

        {/* Goal */}
        {type !== 'boolean' && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>
              Objectif ({type === 'duration' ? 'minutes' : 'répétitions'})
            </label>
            <input
              type="number"
              min="1"
              value={goalValue}
              onChange={e => setGoalValue(e.target.value)}
              placeholder={type === 'duration' ? '30' : '10'}
              className="w-full px-3 py-2 text-sm rounded-lg outline-none"
              style={{
                backgroundColor: 'var(--bg)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
                fontFamily: 'JetBrains Mono, monospace',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = 'var(--accent)' }}
              onBlur={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
            />
          </div>
        )}

        {/* Color */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>
            Couleur
          </label>
          <div className="flex gap-2 flex-wrap">
            {COLORS.map(c => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className="w-6 h-6 rounded-full flex-shrink-0 transition-transform duration-150"
                style={{
                  backgroundColor: c,
                  transform: color === c ? 'scale(1.2)' : 'scale(1)',
                  boxShadow: color === c ? `0 0 0 2px var(--bg), 0 0 0 3px ${c}` : 'none',
                }}
              />
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-1">
          <button onClick={close} className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Annuler
          </button>
          <button
            onClick={submit}
            disabled={!name.trim()}
            className="text-xs px-4 py-2 rounded-lg transition-colors duration-150 disabled:opacity-40"
            style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
          >
            {editing ? 'Modifier' : 'Ajouter'}
          </button>
        </div>
      </div>
    </div>
  )
}
