import { FinancialError, integer, multiply } from './money'

export const growthLimit = 10_000_000

function bounded(value: number, min: number, max: number) {
  if (!Number.isFinite(value) || value < min || value > max) {
    throw new FinancialError('scenario', 'Check the scenario bounds and rate.')
  }
  return value
}

function principal(value: number) {
  return bounded(integer(value), 0, growthLimit)
}

function projection(contributions: number, future: number) {
  const value = bounded(future, 0, Number.MAX_SAFE_INTEGER)
  return { contributions, value, gain: value - contributions }
}

// Inputs and outputs use paise. Only these hypothetical results may include fractions of a paisa.
// Rates are decimal fractions, e.g. 0.08 for 8%.
export function monthlyGrowth(contribution: number, annualRate: number, months: number) {
  const rate = bounded(annualRate, -0.5, 0.3) / 12
  const count = bounded(integer(months), 1, 360)
  const total = multiply(principal(contribution), count)
  const factor = rate === 0 ? count : Math.expm1(count * Math.log1p(rate)) / rate
  return projection(total, contribution * factor)
}

export function lumpGrowth(value: number, annualRate: number, years: number) {
  const factor = (1 + bounded(annualRate, -0.5, 0.3)) ** bounded(integer(years), 1, 30)
  return projection(principal(value), value * factor)
}

export function inflation(value: number, rate: number, years: number) {
  const factor = (1 + bounded(rate, 0, 0.2)) ** bounded(integer(years), 1, 30)
  return { futurePrice: principal(value) * factor, purchasingPower: value / factor }
}

export function riskScenarios(value: number, rates: readonly number[]) {
  principal(value)
  return rates.map(rate => ({ rate, ...lumpGrowth(value, rate, 1) }))
}

export function diversify(weightA: number, weightB: number, rateA: number, rateB: number) {
  if (bounded(weightA, 0, 100) + bounded(weightB, 0, 100) !== 100) {
    throw new FinancialError('scenario', 'Weights must total 100%.')
  }
  return (weightA * bounded(rateA, -0.5, 0.3) + weightB * bounded(rateB, -0.5, 0.3)) / 100
}
