const RADIUS = 88
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

interface Props {
  secondsRemaining: number
  totalSeconds: number
  isRunning: boolean
  color?: string
}

export function TimerRing({ secondsRemaining, totalSeconds, isRunning, color = '#5E6AD2' }: Props) {
  const progress = totalSeconds > 0 ? secondsRemaining / totalSeconds : 1
  const dashOffset = CIRCUMFERENCE * (1 - progress)

  const minutes = Math.floor(secondsRemaining / 60).toString().padStart(2, '0')
  const seconds = (secondsRemaining % 60).toString().padStart(2, '0')

  return (
    <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
      <svg
        width="200"
        height="200"
        style={{ transform: 'rotate(-90deg)', position: 'absolute' }}
      >
        {/* Track */}
        <circle
          cx="100" cy="100" r={RADIUS}
          fill="none"
          stroke="var(--border)"
          strokeWidth="5"
        />
        {/* Progress */}
        <circle
          cx="100" cy="100" r={RADIUS}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          style={{ transition: isRunning ? 'stroke-dashoffset 1s linear' : 'stroke-dashoffset 0.3s ease' }}
        />
      </svg>

      {/* Time display */}
      <span
        className="text-4xl font-medium z-10"
        style={{
          color: 'var(--text)',
          fontFamily: 'JetBrains Mono, monospace',
          letterSpacing: '-0.02em',
        }}
      >
        {minutes}:{seconds}
      </span>
    </div>
  )
}
