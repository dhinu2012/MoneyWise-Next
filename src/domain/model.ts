import { z } from 'zod'
import { validDate } from './dates'
import { amountLimit } from './money'

export const id = z.string().min(1).refine(value => value.trim() === value)
export const date = z.string().refine(validDate)
export const timestamp = z.iso.datetime({ precision: 3 })
export const positive = z.int().positive().max(amountLimit)
const estimate = z.int().min(0).max(amountLimit)
const label = z.string().trim().min(1).max(40)
const type = z.enum(['income', 'expense'])

export const categorySchema = z.strictObject({
  id, type, name: label, archived: z.boolean(), origin: z.enum(['default', 'custom']),
})

export const entryFields = {
  type, amountPaise: positive, date, categoryId: id,
  note: z.string().trim().max(120).optional(),
  classification: z.enum(['need', 'want', 'unclassified']).optional(),
}

const legacyTransaction = z.strictObject({
  ...entryFields, id, createdAt: timestamp, updatedAt: timestamp,
}).refine(row => row.type === 'expense' || row.classification === undefined,
  'Only expenses can have a classification.')

export const wallet=z.enum(['general','cash','digital'])
export type Wallet=z.infer<typeof wallet>
export const transactionSchema=legacyTransaction.safeExtend({wallet:wallet.optional(),name:label.optional()})
export const goalFields = { title: label.optional(), targetPaise: positive, deadline: date }
export const goalSchema = z.strictObject({
  ...goalFields, id, reservedPaise: estimate,
  milestonesEarned: z.array(z.union([z.literal(25), z.literal(50), z.literal(75), z.literal(100)]))
    .refine(values => new Set(values).size === values.length),
}).refine(goal => goal.reservedPaise <= goal.targetPaise, 'Reserve exceeds target.')

const cadence = z.enum(['daily', 'weekly', 'monthly'])
const netSaving = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('total'), amountPaise: estimate }),
  z.strictObject({ kind: z.literal('recurring'), amountPaise: estimate, firstDate: date, cadence }),
])

export const planSchema = z.strictObject({
  mode: z.enum([...cadence.options, 'irregular']),
  horizon: z.union([
    z.strictObject({ manualDays: z.int().min(1).max(366) }),
    z.strictObject({ nextRefillDate: date }),
  ]),
  remainingEssentialPaise: estimate,
  expectedAllowancePaise: estimate.optional(),
  netSavingAssumption: netSaving.optional(),
}).refine(plan => plan.mode !== 'irregular' || 'manualDays' in plan.horizon,
  'Irregular plans require an explicit manual period.')

export const budgetSchema = z.strictObject({ categoryId: id, monthlyLimitPaise: positive })

export const legacyShape = z.strictObject({
  schemaVersion: z.literal(1), revision: z.int().nonnegative(),
  transactions: z.array(legacyTransaction), categories: z.array(categorySchema),
  goal: goalSchema.nullable(), plan: planSchema.nullable(), budgets: z.array(budgetSchema),
  wishlist: z.array(z.strictObject({
    id, label, amountPaise: positive, reconsiderDate: date.optional(),
    createdAt: timestamp, state: z.enum(['planned', 'closed']),
  })),
  preferences: z.strictObject({
    onboardingCompleted: z.boolean(), dismissedInsightKeys: z.array(id),
  }),
  achievementEvents: z.array(z.strictObject({
    key: id, kind: id, earnedAt: timestamp, periodKey: id.optional(),
  })),
})

export const movement={date,wallet,amountPaise:positive}
export const debtFields={...movement,label,direction:z.enum(['borrow','lend']),due:date.optional()}
export const templateFields={type,amountPaise:positive,categoryId:id,wallet,cadence,start:date,end:date.optional(),note:entryFields.note}
export const debtSchema=z.strictObject({...debtFields,id,payments:z.array(z.strictObject({id,...movement}))})
export type Debt=z.infer<typeof debtSchema>
export const templateSchema=z.strictObject({...templateFields,id,paused:z.boolean(),posted:z.array(date)})
export type Template=z.infer<typeof templateSchema>
export const transferFields={amountPaise:positive,from:wallet,to:wallet}
export const sandboxSchema=z.strictObject({weight:z.int().min(0).max(100),years:z.int().min(1).max(10),path:z.enum(['rise','flat','fall','mixed'])})
export const pointKey=z.string().regex(/^(first|saving|reflection|learn-(scam|risk|budget)|week-\d{4}-\d{2}-\d{2})$/)
  .refine(k=>!k.startsWith('week-') || (validDate(k.slice(5)) && new Date(k.slice(5)+'T00:00:00Z').getUTCDay()===1))
export const workspaceShape=legacyShape.extend({
  completedGoals:z.array(goalSchema.safeExtend({
    completedOn:date, savedAtCompletion:positive,
    symbol:z.enum(['headphones','book','bike','star'])
  }).refine(g=>g.savedAtCompletion===g.targetPaise)).optional(),
  schemaVersion:z.literal(2),transactions:z.array(transactionSchema),otherGoals:z.array(goalSchema),
  debts:z.array(debtSchema),templates:z.array(templateSchema),
  transfers:z.array(z.strictObject({id,date,...transferFields})),
  points:z.array(z.strictObject({key:pointKey,earnedAt:timestamp})),
})
export type Workspace = z.infer<typeof workspaceShape>
export type Transaction = z.infer<typeof transactionSchema>
export type Category = z.infer<typeof categorySchema>
export type Goal = z.infer<typeof goalSchema>
export type Plan = z.infer<typeof planSchema>
export type Budget = z.infer<typeof budgetSchema>
