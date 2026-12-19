export const amountLimit = 100_000_000

export class FinancialError extends Error {
  constructor(readonly code: 'amount' | 'overflow' | 'date' | 'allocation' | 'scenario' | 'reference',
    message: string) {
    super(message)
  }
}

export function integer(value: number) {
  if (!Number.isSafeInteger(value)) throw new FinancialError('overflow', 'Use a safe whole number.')
  return value
}

export function amount(value: number, allowZero = false) {
  if (!Number.isSafeInteger(value) || value < (allowZero ? 0 : 1) || value > amountLimit) {
    throw new FinancialError('amount', 'Check the amount in paise and the ₹10 lakh limit.')
  }
  return value
}

export function parseMoney(text: string, allowZero = false) {
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(text.trim())
  if (!match) throw new FinancialError('amount', 'Enter rupees with up to two decimal places.')
  const digits = match[1] + (match[2] ?? '').padEnd(2, '0')
  return amount(Number(digits), allowZero)
}

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 2,
})

export function formatMoney(paise: number) {
  // A decimal string preserves the last paisa even near MAX_SAFE_INTEGER.
  const digits = String(Math.abs(integer(paise))).padStart(3, '0')
  const decimal = (paise < 0 ? '-' : '') + digits.slice(0, -2) + '.' + digits.slice(-2)
  return rupees.format(decimal as `${number}`)
}

export function add(a: number, b: number) {
  return integer(integer(a) + integer(b))
}

export function subtract(a: number, b: number) {
  return integer(integer(a) - integer(b))
}

export function multiply(a: number, b: number) {
  return integer(integer(a) * integer(b))
}

export function divide(value: number, divisor: number, rounding: 'up' | 'down') {
  if (integer(value) < 0 || integer(divisor) <= 0) {
    throw new FinancialError('amount', 'Use nonnegative funds and a positive period.')
  }
  const denominator = BigInt(divisor)
  return Number((BigInt(value) + (rounding === 'up' ? denominator - 1n : 0n)) / denominator)
}

export function percent(part: number, total: number) {
  if (integer(total) <= 0) throw new FinancialError('amount', 'A positive base is required.')
  const result = (integer(part) / total) * 100
  if (Math.abs(result) > Number.MAX_SAFE_INTEGER) {
    throw new FinancialError('overflow', 'Percentage exceeds the supported range.')
  }
  return result
}
