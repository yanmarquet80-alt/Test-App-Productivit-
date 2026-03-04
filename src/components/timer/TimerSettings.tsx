import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useAppState, useAppDispatch } from '@/store/AppContext'

export function TimerSettings() {
  const { timer } = useAppState()
  const dispatch = useAppDispatch()
  const [open, setOpen] = useState(false)

  const { settings } = timer

  const update = (key: keyof typeof settings, value: number | boolean) => {
    dispatch({ type: 'TIMER_UPDATE_SETTINGS', payload: { [key]: value } })
  }

  return (
    <div className="w-full max-w-xs">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-xs transition-colors duration-150"
        style={{ color: 'var(--text-muted)' }}
      >
        Paramètres
        {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      {open && (
        <div
          className="mt-3 p-4 rounded-lg border flex flex-col gap-4"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          {[
            { key: 'workDuration' as const, label: 'Travail', unit: 'min' },
            { key: 'shortBreakDuration' as const, label: 'Pause courte', unit: 'min' },
            { key: 'longBreakDuration' as const, label: 'Pause longue', unit: 'min' },
          ].map(({ key, label, unit }) => (
            <div key={key} className="flex items-center justify-between gap-4">
              <span className="text-xs" style={{ color: 'var(--text-sub)' }}>{label}</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={Math.round(settings[key] / 60)}
                  onChange={e => update(key, parseInt(e.target.value) * 60)}
                  className="w-14 px-2 py-1 text-xs text-center rounded outline-none"
                  style={{
                    backgroundColor: 'var(--bg)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                />
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{unit}</span>
              </div>
            </div>
          ))}

          {[
            { key: 'autoStartBreaks' as const, label: 'Démarrage auto pauses' },
            { key: 'autoStartWork' as const, label: 'Démarrage auto travail' },
          ].map(({ key, label }) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-xs" style={{ color: 'var(--text-sub)' }}>{label}</span>
              <button
                onClick={() => update(key, !settings[key])}
                className="w-8 h-4 rounded-full transition-colors duration-150 relative"
                style={{ backgroundColor: settings[key] ? 'var(--accent)' : 'var(--muted)' }}
              >
                <span
                  className="absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform duration-150"
                  style={{ transform: settings[key] ? 'translateX(18px)' : 'translateX(2px)' }}
                />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
