import { useId } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { goalSymbol } from '../domain/accounts'

const shapes = {
  headphones: 'M24 51v-5a24 24 0 0 1 48 0v5 M24 48q0-5 6-5h5v23h-5q-6 0-6-6z M72 48q0-5-6-5h-5v23h5q6 0 6-6z M32 35q15-20 32 0',
  book: 'M48 38Q36 28 24 31v31q13-2 24 6 11-8 24-6V31q-12-3-24 7v30 M31 42l10 3m-10 6 10 3m14-9 10-3m-10 12 10-3',
  bike: 'M39 57a10 10 0 1 1-20 0 10 10 0 1 1 20 0M77 57a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M29 57l11-18h20L48 57H29m19 0L37 31m-6 0h11m25 26L57 28h10',
  star: 'M48 23l8 16 18 3-13 13 3 17-16-8-16 8 3-17-13-13 18-3Z',
}

export function GoalEmblem({ title, symbol, progress }: { title?: string | undefined; symbol?: keyof typeof shapes; progress: number }) {
  const reduce = useReducedMotion()
  const gradId = useId()
  const clamped = Math.max(0, Math.min(100, progress))
  const complete = clamped >= 100
  return (
    <svg className={complete ? 'goal-emblem is-complete' : 'goal-emblem'} viewBox="0 0 96 96" aria-hidden="true" fill="none">
      <defs>
        <radialGradient id={gradId} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="var(--mw-accent)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--mw-accent-stroke)" stopOpacity="0.88" />
        </radialGradient>
      </defs>
      {/* Subtle ambient complete halo */}
      {complete && <circle cx="48" cy="48" r="46.5" stroke="var(--mw-accent-stroke)" strokeWidth="1.5" opacity="0.5" />}
      {/* Base ring track */}
      <circle cx="48" cy="48" r="42" stroke="var(--mw-surface-subtle)" strokeWidth="7" />
      <circle cx="48" cy="48" r="42" stroke="var(--mw-border)" strokeWidth="1" />
      {/* Animated progress arc */}
      <m.circle
        cx="48" cy="48" r="42" pathLength="100"
        stroke={complete ? 'var(--mw-success-fill)' : 'var(--mw-chart-1)'}
        strokeWidth="7" strokeLinecap="round"
        transform="rotate(-90 48 48)"
        initial={false}
        animate={{ strokeDasharray: clamped > 0 ? `${clamped} 100` : '0 100' }}
        transition={{ duration: reduce ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Quarter milestone ticks */}
      {[90, 180, 270].map(deg => (
        <line key={deg} x1="48" y1="3" x2="48" y2="9" stroke="var(--mw-surface)" strokeWidth="1.5"
          transform={`rotate(${deg} 48 48)`} opacity="0.7" />
      ))}
      {/* Inner medallion disc */}
      <circle cx="48" cy="48" r="33.5" fill={`url(#${gradId})`} />
      <circle cx="48" cy="48" r="32.5" stroke="var(--mw-on-accent)" strokeOpacity="0.08" strokeWidth="1.5" />
      <path d={shapes[symbol ?? goalSymbol(title)]} stroke="var(--mw-on-accent)" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}
