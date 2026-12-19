import { walletNames } from './Sheet'
import { ChevronRight } from 'lucide-react'
import { categoryIcon } from './categoryDisplay'
import { displayDate } from '../application/overview'
import type { Transaction, Workspace } from '../domain/model'
import { formatMoney } from '../domain/money'
import type { Editor } from './useTracker'

export type PageProps = { workspace: Workspace, open: (editor: Editor) => void }

export function Entries({ workspace, open, rows, grouped }: PageProps & { grouped?: boolean, rows: Transaction[] }) {
  const names = new Map(workspace.categories.map(category => [category.id, category.name]))
  return (
    <ul className="entries">
      {rows.map(row => {
        const income = row.type === 'income'
        const Icon = categoryIcon(row.categoryId, income)
        const categoryName = names.get(row.categoryId)
        const assignedWallet = row.wallet && row.wallet !== 'general' ? walletNames[row.wallet] : ''
        const meta = [
          row.name ? categoryName : '',
          !grouped ? displayDate(row.date) : '',
          assignedWallet,
        ].filter(Boolean).join(' · ')
        return (
          <li key={row.id} data-entry={row.id}>
            <button type="button" onClick={() => open({ kind: 'entry', entry: row })}>
              <span className={'entry-icon ' + row.type}><Icon size={18} aria-hidden /></span>
              <span className="entry-label">
                <strong>{row.name || categoryName}</strong>
                {meta && <small>{meta}</small>}
                {row.note && <span className="note">{row.note}</span>}
              </span>
              <span className="sr-only">{income ? 'Income' : 'Expense'}</span>
              <strong className={'mw-money ' + row.type}>{income ? '+' : '−'}{formatMoney(row.amountPaise)}</strong>
              <ChevronRight aria-hidden size={16} />
              <span className="sr-only">Edit transaction</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
