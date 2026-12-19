import { accounts,capacity } from '../domain/accounts'
import { categoryShares } from '../domain/ledger'
import { formatMoney, percent } from '../domain/money'
import type { Workspace } from '../domain/model'
import { goalStatus, planSummary } from '../domain/planning'

export function overview(workspace: Workspace, today: string) {
  const { transactions, goal, plan, categories } = workspace
  const ledger = accounts(workspace)
  const status = goalStatus(goal, today)
  const funds = planSummary(ledger.balance, ledger.reserved, plan, today,ledger.owed)
  const maxReserve = capacity(workspace,goal)
  const names = new Map(categories.map(category => [category.id, category.name]))
  let offset = 0
  const spending = categoryShares(transactions).map(group => {
    const start = offset
    offset += group.share
    return { ...group, name: names.get(group.categoryId)!, start }
  })
  const slices = [
    { label: 'Saved for goals', value: funds.reserved },
    ...(ledger.owed?[{label:'Money to repay',value:ledger.owed}]:[]),
    ...(plan ? [{ label: 'Upcoming costs', value: funds.essentials }] : []),
    { label: 'Available to spend', value: funds.flexible },
  ].map(item => ({
    ...item, width: ledger.balance > 0 && !funds.shortfall ? percent(item.value, ledger.balance) : 0,
  }))
  return { ledger, status, funds, maxReserve, spending, slices }
}

export type Overview = ReturnType<typeof overview>

export function goalMessage(status: NonNullable<Overview['status']>) {
  if (status.status === 'achieved') return 'Goal reached. Your money is still saved.'
  if (status.status === 'today') return formatMoney(status.gap) + ' still needed today.'
  if (status.status === 'overdue') return 'Deadline passed. ' + formatMoney(status.gap) + ' still to save.'
  return 'Save ' + formatMoney(status.daily!) + ' a day for ' + status.days + (status.days === 1 ? ' day.' : ' days.')
}

export function displayDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(date + 'T00:00:00Z'))
}

export function amountInput(paise: number) {
  return formatMoney(paise).replace(/[₹,]/g, '')
}

export function progressText(value: number) {
  return value > 0 && value < 0.1 ? '<0.1%' :
    value < 100 && value > 99.9 ? '>99.9%' :
    value.toLocaleString('en-IN', { maximumFractionDigits: 1 }) + '%'
}
