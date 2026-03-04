import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react'
import { useAppState, useAppDispatch } from '@/store/AppContext'

export function TimerControls() {
  const { timer } = useAppState()
  const dispatch = useAppDispatch()

  const isRunning = timer.status === 'running'
  const isIdle = timer.status === 'idle'

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => dispatch({ type: 'TIMER_RESET' })}
        className="p-2 rounded-lg transition-colors duration-150"
        style={{ color: 'var(--text-muted)' }}
        onMouseEnter={e => {
          ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-sub)'
          ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--surface-hover)'
        }}
        onMouseLeave={e => {
          ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)'
          ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'
        }}
        title="Réinitialiser"
      >
        <RotateCcw size={16} />
      </button>

      {/* Main play/pause */}
      <button
        onClick={() =>
          dispatch({ type: isRunning ? 'TIMER_PAUSE' : 'TIMER_START' })
        }
        className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-150"
        style={{
          backgroundColor: isRunning ? 'rgba(94,106,210,0.15)' : 'var(--accent)',
          border: isRunning ? '1px solid var(--accent)' : 'none',
          color: isRunning ? 'var(--accent)' : '#fff',
        }}
      >
        {isRunning ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: 2 }} />}
      </button>

      <button
        onClick={() => dispatch({ type: 'TIMER_SKIP_PHASE' })}
        disabled={isIdle}
        className="p-2 rounded-lg transition-colors duration-150 disabled:opacity-30"
        style={{ color: 'var(--text-muted)' }}
        onMouseEnter={e => {
          if (!isIdle) {
            ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-sub)'
            ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--surface-hover)'
          }
        }}
        onMouseLeave={e => {
          ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)'
          ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'
        }}
        title="Passer la phase"
      >
        <SkipForward size={16} />
      </button>
    </div>
  )
}
