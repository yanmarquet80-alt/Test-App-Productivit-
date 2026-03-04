import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { useAppState, useAppDispatch } from '@/store/AppContext'

const PRESET_COLORS = [
  '#5E6AD2', '#22C55E', '#F59E0B', '#EF4444',
  '#8B5CF6', '#06B6D4', '#EC4899', '#84CC16',
]

export function CategoryForm() {
  const { ui, categories } = useAppState()
  const dispatch = useAppDispatch()

  const editing = ui.editingCategoryId ? categories.find(c => c.id === ui.editingCategoryId) : null

  const [name, setName] = useState('')
  const [color, setColor] = useState(PRESET_COLORS[0])

  useEffect(() => {
    if (editing) {
      setName(editing.name)
      setColor(editing.color)
    } else {
      setName('')
      setColor(PRESET_COLORS[0])
    }
  }, [editing, ui.categoryFormOpen])

  const close = () => dispatch({ type: 'CLOSE_CATEGORY_FORM' })

  const submit = () => {
    if (!name.trim()) return
    if (editing) {
      dispatch({ type: 'UPDATE_CATEGORY', payload: { id: editing.id, name: name.trim(), color } })
    } else {
      dispatch({ type: 'ADD_CATEGORY', payload: { name: name.trim(), color } })
    }
    close()
  }

  if (!ui.categoryFormOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
      onClick={e => { if (e.target === e.currentTarget) close() }}
    >
      <div
        className="w-full max-w-sm rounded-lg p-6 flex flex-col gap-5"
        style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>
            {editing ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
          </h2>
          <button onClick={close} style={{ color: 'var(--text-muted)' }}>
            <X size={16} />
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>Nom</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()}
            autoFocus
            placeholder="Ex: Sport"
            className="w-full px-3 py-2 text-sm rounded-lg outline-none"
            style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)' }}
            onFocus={e => { e.currentTarget.style.borderColor = 'var(--accent)' }}
            onBlur={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>Couleur</label>
          <div className="flex gap-2 flex-wrap">
            {PRESET_COLORS.map(c => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className="w-6 h-6 rounded-full transition-transform duration-150"
                style={{
                  backgroundColor: c,
                  transform: color === c ? 'scale(1.2)' : 'scale(1)',
                  boxShadow: color === c ? `0 0 0 2px var(--bg), 0 0 0 3px ${c}` : 'none',
                }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button onClick={close} className="text-xs" style={{ color: 'var(--text-muted)' }}>Annuler</button>
          <button
            onClick={submit}
            disabled={!name.trim()}
            className="text-xs px-4 py-2 rounded-lg disabled:opacity-40"
            style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
          >
            {editing ? 'Modifier' : 'Ajouter'}
          </button>
        </div>
      </div>
    </div>
  )
}
