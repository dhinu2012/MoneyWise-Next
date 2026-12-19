import { useEffect, type RefObject, useState } from 'react'
import { Delete, Keyboard, Calculator } from 'lucide-react'
import { parseMoney, formatMoney } from '../domain/money'

export function keyValue(value: string, key: string) {
  if (key === 'erase') return value.slice(0, -1)
  if (key === '.') return !value ? '0.' : /^\d+$/.test(value) ? value + '.' : value
  const next = (value === '0' ? '' : value) + key
  try { parseMoney(next, true); return next } catch { return value }
}

// Only currency fields opt in. The text field stays editable for hardware keyboards.
export function useMoneyKeys(
  ref: RefObject<HTMLInputElement | null>,
  value: string,
  change: (s: string) => void,
  initial = false,
  options?: { showPreview?: boolean; onDone?: () => void },
) {
  const showPreview = options?.showPreview ?? false
  const [compact, setCompact] = useState(() => matchMedia('(max-width: 767px), (pointer: coarse)').matches)
  const [rejected, reject] = useState('')
  const [native, setNative] = useState(false)
  const [open, setOpen] = useState(initial)
  useEffect(() => {
    const query = matchMedia('(max-width: 767px), (pointer: coarse)')
    const update = () => setCompact(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  const custom = compact && !native
  function toggle() {
    const input = ref.current
    if (!input) return
    input.blur()
    input.inputMode = native ? 'none' : 'decimal'
    setNative(!native)
    setOpen(true)
    input.focus({ preventScroll: true })
  }
  function done() {
    ref.current?.blur()
    setOpen(false)
    options?.onDone?.()
  }
  let formatted: string
  try { formatted = formatMoney(parseMoney(value, true)) } catch { formatted = value ? '₹' + value : '₹0' }
  return {
    isOpen: compact && open,
    props: {
      inputMode: custom ? 'none' as const : 'decimal' as const,
      onFocus: () => setOpen(true),
      onClick: () => setOpen(true),
    },
    pad: compact && open && <div className="keypad" role="group" aria-label="Money keypad">
      <div className="line keypad-bar">
        {showPreview ? <strong aria-live="polite">{formatted}</strong> : <span className="keypad-spacer" aria-hidden="true" />}
        <button type="button" className="keypad-util with-icon" onClick={toggle}>
          {native ? <Calculator size={16} aria-hidden /> : <Keyboard size={16} aria-hidden />}
          {native ? 'Money keypad' : 'Use keyboard'}
        </button>
        <button type="button" className="keypad-util keypad-done" onClick={done}>Done</button>
      </div>
      {custom && rejected === value && value && <p className="warning" role="status">Key ignored · up to ₹10 lakh and two decimals.</p>}
      {custom && <div className="digits">{['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'erase'].map(k =>
        <button key={k} type="button" aria-label={k === 'erase' ? 'Backspace' : k === '.' ? 'Decimal point' : k}
          onClick={() => {
            const next = keyValue(value, k)
            reject(next === value && !(value === '0' && k === '0') ? value : '')
            change(next)
          }}>{k === 'erase' ? <Delete size={21} aria-hidden /> : k}</button>)}</div>}
    </div>,
    hide: () => setOpen(false),
    show: () => {
      setOpen(true)
      ref.current?.focus({ preventScroll: true })
    },
  }
}
