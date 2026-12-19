/**
 * Original lightweight inline SVG visuals for MoneyWise M8.3.
 * Zero external assets, 100% offline-safe, strictly semantic CSS tokens.
 */

export function EmptyWalletArt() {
  return (
    <svg className="empty-wallet-art" viewBox="0 0 120 76" fill="none" aria-hidden="true">
      <circle cx="90" cy="24" r="18" fill="var(--mw-accent)" opacity="0.16" />
      <rect x="20" y="24" width="66" height="40" rx="10" fill="var(--mw-hero-track)" stroke="var(--mw-hero-border)" strokeWidth="2" />
      <path d="M26 24v-4a6 6 0 0 1 5-6l40-6a5 5 0 0 1 6 5v11" stroke="var(--mw-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
      <rect x="64" y="38" width="26" height="14" rx="7" fill="var(--mw-hero)" stroke="var(--mw-accent)" strokeWidth="2" />
      <circle cx="72" cy="45" r="2.5" fill="var(--mw-accent)" />
      <path d="M90 30V18" stroke="var(--mw-accent)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M90 23c0-5 5-8 10-7-1 5-5 8-10 7Z" fill="var(--mw-accent)" />
      <path d="M90 26c0-4-4-6-8-5 1 4 4 6 8 5Z" fill="var(--mw-accent)" opacity="0.72" />
    </svg>
  )
}

export function ExploreMotif({ kind }: { kind: 'grow' | 'wish' }) {
  if (kind === 'grow') {
    return (
      <svg className="explore-motif" viewBox="0 0 96 64" fill="none" aria-hidden="true">
        <path d="M8 54C26 52 38 42 52 32C64 23 76 16 88 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M8 54C26 52 38 42 52 32C64 23 76 16 88 12V64H8Z" fill="currentColor" opacity="0.1" />
        <circle cx="88" cy="12" r="4" fill="currentColor" />
      </svg>
    )
  }
  return (
    <svg className="explore-motif" viewBox="0 0 96 64" fill="none" aria-hidden="true">
      <circle cx="70" cy="24" r="18" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" opacity="0.55" />
      <path d="M70 11l3.6 7.4 8.1 1.2-5.9 5.7 1.4 8.1-7.2-3.8-7.2 3.8 1.4-8.1-5.9-5.7 8.1-1.2Z" fill="currentColor" opacity="0.18" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Interactive balance scale SVG demonstrating how two holdings combine.
 * Tilts based on weighted outcome delta (positive lifts right, loss tips left).
 */
export function ScaleDiagram({ weight, other, combined, down }: {
  weight: number
  other: number
  combined: number
  down: boolean
}) {
  const clamped = Math.max(-18, Math.min(18, combined * 0.9))
  const angle = -clamped
  const leftSize = 11 + (weight / 100) * 11
  const rightSize = 11 + (other / 100) * 11
  const beamColor = combined < 0 ? 'var(--mw-danger-fill)' : 'var(--mw-success-fill)'

  return (
    <svg className="scale-diagram" viewBox="0 0 260 132" fill="none" role="img"
      aria-label={`Balance scale showing A ${weight}% and B ${other}%, combined return ${combined}%`}>
      {/* Base & pillar */}
      <path d="M104 104h52" stroke="var(--mw-control)" strokeWidth="4" strokeLinecap="round" />
      <path d="M130 104V40" stroke="var(--mw-control)" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="130" cy="38" r="5.5" fill={beamColor} stroke="var(--mw-surface)" strokeWidth="2" />

      {/* Rotating beam */}
      <g className="scale-beam" style={{ transform: `rotate(${angle}deg)`, transformOrigin: '130px 38px' }}>
        <path d="M46 38H214" stroke={beamColor} strokeWidth="4" strokeLinecap="round" />
        {/* Left weight (A) */}
        <g transform="translate(52 38)">
          <line x1="0" y1="0" x2="0" y2="20" stroke="var(--mw-control)" strokeWidth="1.8" />
          <circle cx="0" cy={20 + leftSize * 0.55} r={leftSize} fill="var(--mw-danger-bg)" stroke="var(--mw-danger-fill)" strokeWidth="2.5" />
          <text x="0" y={24 + leftSize * 0.55} textAnchor="middle" fill="var(--mw-danger)" fontSize="11" fontWeight="700">A</text>
        </g>
        {/* Right weight (B) */}
        <g transform="translate(208 38)">
          <line x1="0" y1="0" x2="0" y2="20" stroke="var(--mw-control)" strokeWidth="1.8" />
          <circle cx="0" cy={20 + rightSize * 0.55} r={rightSize}
            fill={down ? 'var(--mw-danger-bg)' : 'var(--mw-success-bg)'}
            stroke={down ? 'var(--mw-danger-fill)' : 'var(--mw-success-fill)'} strokeWidth="2.5" />
          <text x="0" y={24 + rightSize * 0.55} textAnchor="middle"
            fill={down ? 'var(--mw-danger)' : 'var(--mw-success)'} fontSize="11" fontWeight="700">B</text>
        </g>
      </g>

      {/* Combined readout cleanly below the base */}
      <text x="130" y="124" textAnchor="middle" fill="var(--mw-muted)" fontSize="11" fontWeight="600">
        {combined < 0 ? 'Net loss tilt' : combined > 0 ? 'Net gain tilt' : 'Balanced'}
      </text>
    </svg>
  )
}

/**
 * Side-by-side purchasing-power basket visualizer for inflation lessons.
 */
export function PowerBars({ todayLabel, futureLabel, powerRatio, years }: {
  todayLabel: string
  futureLabel: string
  powerRatio: number
  years: string
}) {
  const pct = Math.max(4, Math.min(100, powerRatio * 100))
  return (
    <div className="power-bars" aria-hidden="true">
      <div className="power-col">
        <div className="power-well">
          <div className="power-fill power-today" style={{ height: '100%' }}>
            <span>100%</span>
          </div>
        </div>
        <strong>Today</strong>
        <small>{todayLabel}</small>
      </div>
      <div className="power-col">
        <div className="power-well">
          <div className="power-fill power-later" style={{ height: `${pct}%` }}>
            {pct >= 28 && <span>{Math.round(pct)}%</span>}
          </div>
        </div>
        <strong>In {years} yrs</strong>
        <small>{futureLabel} power</small>
      </div>
    </div>
  )
}
