type Option<T extends string> = { value: T; label: string }

/**
 * Shared accessible segmented control with CSS GPU-accelerated sliding indicator (M03).
 * Uses zero extra Motion layout bundle overhead and settles instantly under reduced motion.
 */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label?: string
  options: readonly Option<T>[]
  value: T
  onChange: (next: T) => void
}) {
  const index = Math.max(0, options.findIndex(option => option.value === value))
  return (
    <div
      className="segmented seg-track"
      role="group"
      aria-label={label}
      style={{
        '--seg-count': options.length,
        '--seg-index': index,
      } as React.CSSProperties}
    >
      <span className="seg-indicator" aria-hidden="true" />
      {options.map(option => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            className="seg-btn"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
