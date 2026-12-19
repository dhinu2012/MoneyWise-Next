import { FinancialError, integer } from './money'

const dayMs = 86_400_000

export function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return false
  const date = new Date(value + 'T00:00:00Z')
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
}

export function ordinal(value: string) {
  if (!validDate(value)) throw new FinancialError('date', 'Enter a valid date in YYYY-MM-DD form.')
  return Date.parse(value + 'T00:00:00Z') / dayMs
}

export function localToday(clock: Date) {
  const year = String(clock.getFullYear()).padStart(4, '0')
  const month = String(clock.getMonth() + 1).padStart(2, '0')
  const day = String(clock.getDate()).padStart(2, '0')
  const result = [year, month, day].join('-')
  ordinal(result)
  return result
}

export function daysBetween(start: string, end: string) {
  return ordinal(end) - ordinal(start)
}

export function plusDays(start: string, days: number) {
  const end = ordinal(start) + integer(days)
  if (end < ordinal('0001-01-01') || end > ordinal('9999-12-31')) {
    throw new FinancialError('date', 'Date outside years 1–9999.')
  }
  return new Date(end * dayMs).toISOString().slice(0, 10)
}

export function weeks(today: string) {
  return {
    current: { from: plusDays(today, -6), to: today },
    previous: { from: plusDays(today, -13), to: plusDays(today, -7) },
  }
}

function monthIndex(date: string) {
  return Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7)) - 1
}

export function monthlyDate(anchor: string, offset: number) {
  ordinal(anchor)
  const index = monthIndex(anchor) + integer(offset)
  if (index < 12 || index >= 120000) throw new FinancialError('date', 'Month outside years 1–9999.')
  const date = new Date(0)
  date.setUTCFullYear(Math.floor(index / 12), index % 12 + 1, 0)
  date.setUTCDate(Math.min(date.getUTCDate(), Number(anchor.slice(-2))))
  return date.toISOString().slice(0, 10)
}

export function occurrences(first: string, cadence: 'daily' | 'weekly' | 'monthly', today: string, end: string) {
  const elapsed = daysBetween(first, today)
  const last = daysBetween(first, end)
  if (last < 0 || end < today) return 0
  if (cadence === 'monthly') {
    const countThrough = (date: string) => {
      const offset = monthIndex(date) - monthIndex(first)
      return offset + Number(monthlyDate(first, offset) <= date)
    }
    return countThrough(end) - (elapsed > 0 ? countThrough(plusDays(today, -1)) : 0)
  }
  const step = cadence === 'weekly' ? 7 : 1
  return Math.floor(last / step) - Math.max(0, Math.ceil(elapsed / step)) + 1
}
