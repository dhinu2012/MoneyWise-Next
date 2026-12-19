import { ArrowDownLeft, ArrowUpRight, BookOpen, Bus, Coffee, Gamepad2, Gift, ShoppingBag, Trophy, Wallet, Tag } from 'lucide-react'
import type { Category } from '../domain/model'

const icons = new Map([
  ['expense-0', Coffee], ['expense-1', Bus], ['expense-2', BookOpen],
  ['expense-3', Gamepad2], ['expense-4', ShoppingBag], ['expense-5', Tag],
  ['income-0', Wallet], ['income-1', Gift], ['income-2', Trophy], ['income-3', Tag],
])

export function categoryIcon(id: string, income: boolean) {
  return icons.get(id) ?? (income ? ArrowDownLeft : ArrowUpRight)
}

const shortNames = new Map([
  ['Food & snacks', 'Food'], ['Books & school supplies', 'School'], ['Entertainment/gaming', 'Fun'],
])

export function entryLabel(item: Category, choices: Category[]) {
  const short = item.origin === 'default' && shortNames.get(item.name)
  // A student may already have their own category named "Food", for example.
  if (!short || choices.some(c => c.name.toLowerCase() === short.toLowerCase())) return item.name
  return short
}
