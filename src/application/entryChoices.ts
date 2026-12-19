import type { Workspace, Transaction } from '../domain/model'
import { history } from '../domain/ledger'

export function entryChoices(workspace: Workspace, type: Transaction['type'], existing?: string) {
  const options = workspace.categories.filter(c => c.type === type && (!c.archived || c.id === existing))
  const available = new Map(options.map(c => [c.id, c]))
  const recent = new Set<string>()
  for (const row of history(workspace.transactions, workspace.categories, { type })) {
    if (available.has(row.categoryId) && !available.get(row.categoryId)?.archived) recent.add(row.categoryId)
    if (recent.size === 2) break
  }
  return {
    recent,
    choices: [...Array.from(recent, id => available.get(id)!), ...options.filter(c => !recent.has(c.id))],
  }
}
