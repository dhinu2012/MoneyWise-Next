/**
 * Split-weight currency display inspired by high-craft fintech typography.
 * Renders a single contiguous text flow so screen readers and text assertions
 * still read exact values like "₹350" or "₹91,473.02".
 */
export function MoneyAmount({ value, className }: { value: string; className?: string }) {
  const match = value.match(/^([−+-]?)(₹)([^.]+)(\.\d+)?$/)
  if (!match) return <span className={className}>{value}</span>
  const [, sign = '', symbol, whole, decimals = ''] = match
  return (
    <span className={className ? `mw-amt ${className}` : 'mw-amt'}>
      {sign}
      <span className="mw-amt-sym">{symbol}</span>
      <span className="mw-amt-int">{whole}</span>
      {decimals && <span className="mw-amt-dec">{decimals}</span>}
    </span>
  )
}
