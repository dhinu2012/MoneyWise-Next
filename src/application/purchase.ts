import type { Workspace } from '../domain/model'
import { FinancialError, parseMoney, subtract } from '../domain/money'
import { purchasePreview } from '../domain/simulations'

export function previewPrice(workspace: Workspace, input: string, today: string, category?: string) {
  if (!input.trim()) return { prompt: 'Enter a price to preview the impact.' } as const
  try {
    const price = parseMoney(input, true)
    const result = purchasePreview(workspace, price, today, category || undefined)
    const { before, after, originalGoal, goal } = result
    const dailyChange = goal?.daily == null ? null : subtract(goal.daily, originalGoal?.daily ?? 0)
    const outcome = !price ? 'neutral' : after.unfunded ? 'unfunded' :
      result.release || result.extraUncovered || after.uncoveredPrincipal>before.uncoveredPrincipal ? 'affected' : before.shortfall ? 'existing' : 'covered'
    return { preview: { ...result, price, outcome, dailyChange } } as const
  } catch (error) {
    if (!(error instanceof FinancialError)) throw error
    return { error: 'Enter ₹0 to ₹10,00,000 with up to two decimal places. Leave out commas and signs.' } as const
  }
}

export type Purchase = NonNullable<ReturnType<typeof previewPrice>['preview']>
