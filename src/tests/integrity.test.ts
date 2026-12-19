import { expect, it, vi } from 'vitest'
import { ZodError } from 'zod'
import { categoryShares, totals } from '../domain/ledger'
import { goalStatus, planSummary } from '../domain/planning'
import { workspaceSchema, emptyWorkspace } from '../domain/workspace'
import { repository, WorkspaceError } from '../storage/repository'
import { openWorkspace } from '../store/workspace'
import { fixture, row, timestamp, today } from './fixture'

function harness(initial: string | null = JSON.stringify(fixture())) {
  const data = new Map<string, string>()
  const port = {
    getItem: vi.fn((key: string) => data.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => { data.set(key, value) }),
  }
  const normal = repository('normal', () => port)
  const demo = repository('demo', () => port)
  if (initial !== null) data.set(normal.key, initial)
  let sequence = 0
  const providers = { clock: vi.fn(() => new Date(2026, 11, 13, 12)), uuid: () => 'fake-' + ++sequence }
  return { normal, demo, providers, port, data, open: () => openWorkspace(normal, providers) }
}

const snack = { kind: 'add', type: 'expense', categoryId: 'expense-0', amountPaise: 5000, date: today } as const
const cut = { kind: 'edit', type: 'income', categoryId: 'income-0', id: 'allowance', amountPaise: 80000, date: today } as const

it('saves once before publishing, reopens data and derives the new spending share', () => {
  const { open, normal, port } = harness()
  const store = open()
  const listener = vi.fn(state => {
    expect(JSON.parse(normal.readRaw()!)).toEqual(state.workspace)
  })
  store.subscribe(listener)
  const preview = store.preview(snack, 0)
  expect(preview.needsConfirmation).toBe(false)
  expect(listener).not.toHaveBeenCalled()
  const saved = preview.commit()
  expect(listener).toHaveBeenCalledOnce()
  expect(port.setItem).toHaveBeenCalledOnce()
  expect(saved.event?.kind).toBe('add')
  const { workspace, event } = open().getState()
  expect(event).toBeNull()
  expect(workspace.revision).toBe(1)
  expect(totals(workspace.transactions)).toEqual({ balance: 85000, income: 150000, spent: 65000 })
  expect(categoryShares(workspace.transactions)[0]).toMatchObject({ spent: 32000, total: 65000, shareText: '49.2%' })
  expect(goalStatus(workspace.goal, today)).toMatchObject({ reserved: 40000, daily: 8000 })
  expect(planSummary(85000, 40000, workspace.plan, today)).toMatchObject({ flexible: 30000, daily: 4285 })
  expect(() => preview.commit()).toThrow(new WorkspaceError('stale'))
  expect(() => store.preview(snack, 0)).toThrow(new WorkspaceError('stale'))
  expect(Object.isFrozen(saved.workspace.transactions)).toBe(true)
})

it('cancels or explicitly confirms a revision-bound release and never restores it on income', () => {
  const { open, port } = harness()
  const store = open()
  const first = store.getState()
  const pending = store.preview(cut, 0)
  expect(pending).toMatchObject({ needsConfirmation: true, balance: 20000, release: 20000 })
  expect(() => pending.commit()).toThrow(new WorkspaceError('confirmation'))
  pending.cancel()
  expect(() => pending.commit(true)).toThrow(new WorkspaceError('cancelled'))
  expect(store.getState()).toBe(first)
  expect(port.setItem).not.toHaveBeenCalled()
  const draft = { ...cut, amountPaise: 80000 }
  const approved = store.preview(draft, 0)
  draft.amountPaise = 1
  const saved = approved.commit(true)
  expect(goalStatus(saved.workspace.goal, today)).toMatchObject({ reserved: 20000, gap: 180000, daily: 9000 })
  expect(planSummary(20000, 20000, saved.workspace.plan, today).shortfall).toBe(15000)
  const restored = store.preview({ ...cut, amountPaise: 150000 }, 1).commit()
  expect(restored.workspace.goal?.reservedPaise).toBe(20000)
  expect(saved.event?.id).not.toBe(restored.event?.id)
})

it('requires confirmation even when an expense makes the ledger negative', () => {
  const store = harness().open()
  const pending = store.preview({ ...snack, amountPaise: 100000 }, 0)
  expect(pending).toMatchObject({ balance: -10000, release: 40000 })
  expect(() => pending.commit()).toThrow(new WorkspaceError('confirmation'))
  const { workspace } = pending.commit(true)
  expect(workspace.goal?.reservedPaise).toBe(0)
  expect(workspace.plan?.remainingEssentialPaise).toBe(15000)
  expect(totals(workspace.transactions).balance).toBe(-10000)
})

it('changes reservations without creating entries and protects reductions or deletion', () => {
  const store = harness().open()
  const { workspace } = store.preview({ kind: 'reserve', amountPaise: 10000 }, 0).commit()
  expect(workspace.transactions).toEqual(fixture().transactions)
  expect(goalStatus(workspace.goal, today)).toMatchObject({ progress: 25, daily: 7500, reserved: 50000 })
  expect(planSummary(90000, 50000, workspace.plan, today).flexible).toBe(25000)
  store.preview({ kind: 'release', amountPaise: 1000 }, 1).commit(true)
  const reduce = store.preview({ kind: 'goal', targetPaise: 10000, deadline: today }, 2)
  expect(reduce.release).toBe(39000)
  expect(() => reduce.commit()).toThrow(new WorkspaceError('confirmation'))
  expect(reduce.commit(true).workspace.goal?.id).toBe('headphones')
  const remove = store.preview({ kind: 'deleteGoal' }, 3)
  expect(remove.release).toBe(10000)
  expect(remove.commit(true).workspace.goal).toBeNull()
  expect(() => store.preview({ kind: 'deleteGoal' }, 4)).toThrow()
  expect(() => store.preview({ kind: 'reserve', amountPaise: 1 }, 4)).toThrow()
  const create = store.preview({ kind: 'goal', targetPaise: 50000, deadline: today }, 4)
  expect(create.commit().workspace.goal?.reservedPaise).toBe(0)
})

it('restores a deleted transaction and prior reserve together as a new revision', () => {
  const store = harness().open()
  const remove = store.preview({ kind: 'delete', id: 'allowance' }, 0)
  expect(remove).toMatchObject({ needsConfirmation: true, release: 40000 })
  const after = remove.commit(true)
  expect(after.workspace.goal?.reservedPaise).toBe(0)
  const restored = store.undoDelete()
  expect(restored.workspace).toEqual({ ...fixture(), revision: 2 })
  expect(restored.event?.kind).toBe('undo')
  expect(() => store.undoDelete()).toThrow(new WorkspaceError('expired'))
})

it.each(['expired', 'intervening', 'rollback'])('blocks unsafe undo after %s', reason => {
  const { open, providers } = harness()
  const store = open()
  store.preview({ kind: 'delete', id: 'books' }, 0).commit(true)
  if (reason === 'intervening') store.preview(snack, 1).commit()
  else providers.clock.mockReturnValue(new Date(2026, 11, 13, 12, 0, reason === 'expired' ? 8 : -1))
  expect(() => store.undoDelete()).toThrow(new WorkspaceError('expired'))
})

it('supports explicit plan and budget changes with no ledger impact', () => {
  const store = harness().open()
  const budget = { kind: 'budget', categoryId: 'expense-0', monthlyLimitPaise: 1 } as const
  store.preview(budget, 0).commit()
  expect(store.preview({ ...budget, monthlyLimitPaise: 2 }, 1).commit().workspace.budgets)
    .toEqual([{ categoryId: 'expense-0', monthlyLimitPaise: 2 }])
  const remove = { kind: 'removeBudget', categoryId: 'expense-0' } as const
  store.preview(remove, 2).commit(true)
  expect(() => store.preview(remove, 3)).toThrow()
  const result = store.preview({ kind: 'plan', plan: null }, 3).commit(true)
  expect(result.workspace.transactions).toEqual(fixture().transactions)
  expect(result.workspace.plan).toBeNull()
})

it.each(['quota', 'write'] as const)('retains last good snapshot and retries a %s failure', code => {
  const { port, normal, open } = harness()
  const store = open()
  const initial = store.getState()
  const raw = normal.readRaw()
  const listener = vi.fn()
  store.subscribe(listener)
  const pending = store.preview(snack, 0)
  port.setItem.mockImplementationOnce(() => {
    throw code === 'quota' ? new DOMException('Full', 'QuotaExceededError') : new Error('Failure')
  })
  expect(() => pending.commit()).toThrow(new WorkspaceError(code))
  expect(store.getState()).toBe(initial)
  expect(listener).not.toHaveBeenCalled()
  expect(normal.readRaw()).toBe(raw)
  expect(pending.commit().workspace.revision).toBe(1)
})

it('blocks unavailable storage at boot and between preview and save', () => {
  const blocked = repository('normal', () => { throw new Error('denied') })
  expect(() => openWorkspace(blocked)).toThrow(new WorkspaceError('unavailable'))
  const { open, port } = harness()
  const store = open()
  const pending = store.preview(snack, 0)
  port.getItem.mockImplementationOnce(() => { throw new Error('denied') })
  expect(() => pending.commit()).toThrow(new WorkspaceError('unavailable'))
  expect(port.setItem).not.toHaveBeenCalled()
})

it.each([
  ['{', 'malformed'], ['null', 'malformed'], ['{}', 'malformed'],
  ['{"schemaVersion":2}', 'malformed'], ['{"schemaVersion":3}', 'unsupported'], [JSON.stringify({ ...fixture(), balance: 123 }), 'malformed'],
] as const)('preserves unreadable data for private recovery, case %#', (raw, code) => {
  const { open, normal, port } = harness(raw)
  expect(() => open()).toThrow(new WorkspaceError(code))
  expect(port.setItem).not.toHaveBeenCalled()
  expect(normal.readRaw()).toBe(raw)
})

it('rejects changed revisions, same-revision replacements, and a last-moment race', () => {
  const { open, data, normal, port } = harness()
  const store = open()
  const stale = store.preview(cut, 0)
  open().preview(snack, 0).commit()
  expect(() => stale.commit(true)).toThrow(new WorkspaceError('stale'))
  data.set(normal.key, JSON.stringify(emptyWorkspace()))
  expect(() => stale.commit(true)).toThrow(new WorkspaceError('stale'))
  const current = open()
  const pending = current.preview(snack, 0)
  port.getItem.mockReturnValueOnce(JSON.stringify(emptyWorkspace()))
    .mockReturnValueOnce(JSON.stringify(emptyWorkspace())).mockReturnValueOnce(null)
  expect(() => pending.commit()).toThrow(new WorkspaceError('stale'))
  expect(port.setItem).toHaveBeenCalledOnce()
})

it('refuses a mismatched repository revision even with matching raw data', () => {
  const { normal, port } = harness()
  expect(() => normal.write({ ...fixture(), revision: 4 }, normal.readRaw(), today))
    .toThrow(new WorkspaceError('stale'))
  expect(port.setItem).not.toHaveBeenCalled()
})

it('isolates new, normal, demo and device keys across reloads', () => {
  const { data, normal, demo, providers, open } = harness(null)
  data.set('moneywise:device:v1', '{"theme":"dark"}')
  expect(open().getState().workspace).toEqual(emptyWorkspace())
  expect(normal.readRaw()).toBeNull()
  open().preview(snack, 0).commit()
  const original = normal.readRaw()
  const other = openWorkspace(demo, providers)
  expect(other.mode).toBe('demo')
  expect(other.getState().workspace.transactions).toHaveLength(5)
  expect(other.getState().workspace.goal?.deadline).toBe('2027-01-02')
  other.preview({ ...snack, amountPaise: 1 }, 1).commit()
  expect(openWorkspace(demo, providers).getState().workspace.transactions).toHaveLength(6)
  expect(normal.readRaw()).toBe(original)
  expect(demo.readRaw()).not.toBe(original)
  expect(open().getState().workspace.transactions[0]?.amountPaise).toBe(5000)
  expect(data.get('moneywise:device:v1')).toBe('{"theme":"dark"}')
})

it('retains future data after local clock rollback and blocks newly future entries', () => {
  const { providers, open, normal } = harness()
  const store = open()
  const pending = store.preview(snack, 0)
  providers.clock.mockReturnValue(new Date(2026, 11, 12, 12))
  expect(() => pending.commit()).toThrow()
  expect(open().getState().futureIds).toHaveLength(5)
  expect(normal.readRaw()).toBe(JSON.stringify(fixture()))
})

it('signals relevant external changes and detaches listeners without overwriting drafts', () => {
  const { port, data, normal, demo, providers } = harness()
  const browser = Object.assign(new EventTarget(), { localStorage: port })
  const documentEvents = new EventTarget()
  vi.stubGlobal('window', browser)
  vi.stubGlobal('document', documentEvents)
  try {
    const store = openWorkspace(repository('normal'), providers)
    const listener = vi.fn()
    const stop = store.watch(listener)
    documentEvents.dispatchEvent(new Event('visibilitychange'))
    data.set(normal.key, 'broken')
    browser.dispatchEvent(Object.assign(new Event('storage'), { key: demo.key }))
    expect(listener).not.toHaveBeenCalled()
    browser.dispatchEvent(Object.assign(new Event('storage'), { key: normal.key }))
    expect(listener).toHaveBeenCalledWith(new WorkspaceError('malformed'))
    data.delete(normal.key)
    browser.dispatchEvent(Object.assign(new Event('storage'), { key: null }))
    documentEvents.dispatchEvent(new Event('visibilitychange'))
    expect(listener).toHaveBeenCalledWith(new WorkspaceError('stale'))
    stop()
    browser.dispatchEvent(Object.assign(new Event('storage'), { key: normal.key }))
    documentEvents.dispatchEvent(new Event('visibilitychange'))
    expect(listener).toHaveBeenCalledTimes(3)
    expect(store.getState().workspace).toEqual(fixture())
    expect(port.setItem).not.toHaveBeenCalled()
  } finally {
    vi.unstubAllGlobals()
  }
})

it('preserves a broken demo on explicit entry and rejects revision overflow before writing', () => {
  const { demo, data, port, providers, open } = harness(JSON.stringify({
    ...fixture(), revision: Number.MAX_SAFE_INTEGER,
  }))
  data.set(demo.key, 'broken')
  expect(() => openWorkspace(demo, providers)).toThrow(new WorkspaceError('malformed'))
  expect(demo.readRaw()).toBe('broken')
  const store = open()
  expect(() => store.preview(snack, Number.MAX_SAFE_INTEGER).commit()).toThrow()
  expect(port.setItem).not.toHaveBeenCalled()
})

it('rejects invalid command payloads and duplicate generated identities', () => {
  const { providers, open, port } = harness()
  providers.uuid = () => 'snacks'
  const store = open()
  expect(() => store.preview(snack, 0)).toThrow(ZodError)
  expect(() => store.preview({ ...snack, date: '2026-02-29' }, 0)).toThrow(ZodError)
  expect(() => store.preview({ ...snack, categoryId: 'income-0' }, 0)).toThrow()
  expect(() => store.preview({ ...cut, id: 'gone' }, 0)).toThrow()
  expect(() => store.preview({ ...cut, classification: 'want' }, 0)).toThrow(ZodError)
  expect(() => store.preview({ ...snack, note: 'x'.repeat(121) }, 0)).toThrow(ZodError)
  expect(port.setItem).not.toHaveBeenCalled()
})

it('permits keeping an archived reference on edit while excluding it from new records', () => {
  const base = fixture()
  base.categories.find(item => item.id === 'expense-0')!.archived = true
  const store = harness(JSON.stringify(base)).open()
  expect(() => store.preview(snack, 0)).toThrow()
  expect(() => store.preview({ kind: 'budget', categoryId: 'expense-0', monthlyLimitPaise: 1 }, 0)).toThrow()
  const edit = store.preview({ ...snack, kind: 'edit', id: 'snacks', note: '   Test ' }, 0)
  expect(edit.commit().workspace.transactions[1]).toMatchObject({ id: 'snacks', note: 'Test', createdAt: timestamp })
})

it('rejects unknown fields, invalid references, bounds, classifications and duplicate keys', () => {
  const base = fixture()
  const cap = { categoryId: 'expense-0', monthlyLimitPaise: 100 }
  const event = { key: 'first', kind: 'firstEntry', earnedAt: timestamp }
  const entry = row('entry', 1)
  const bad = [
    { revision: -1 }, { revision: Number.MAX_SAFE_INTEGER + 1 }, { transactions: [entry, entry] },
    { transactions: [...base.transactions, row('extra', 1, 'absent')] },
    { transactions: [...base.transactions, { ...entry, type: 'income' }] },
    { transactions: [...base.transactions, { ...entry, updatedAt: '2026-12-12T00:00:00.000Z' }] },
    { goal: { ...base.goal, reservedPaise: 90001 } }, { goal: { ...base.goal, milestonesEarned: [25, 25] } },
    { goal: { ...base.goal, reservedPaise: 200001 } }, { plan: { ...base.plan, budget: 0 } },
    { categories: [...base.categories, { ...base.categories[0], name: 'gifts', id: 'duplicate-name' }] },
    { budgets: [cap, cap] }, { budgets: [{ ...cap, categoryId: 'income-0' }] },
    { achievementEvents: [event, event] }, { plan: { ...base.plan, horizon: { manualDays: 0 } } },
    { plan: { ...base.plan, mode: 'irregular', horizon: { nextRefillDate: today } } },
    { plan: { ...base.plan, horizon: { nextRefillDate: today, manualDays: 1 } } },
    { transactions: [...base.transactions, { ...entry, amountPaise: 0.5 }] },
    { wishlist: [{ id: 'snacks', label: 'Test', amountPaise: 1, state: 'planned', createdAt: timestamp }] },
    { balance: 90000 },
  ]
  for (const patch of bad) expect(workspaceSchema.safeParse({ ...base, ...patch }).success).toBe(false)
})

it('rejects normal, unconfirmed and stale demo resets and preserves records on failure', () => {
  const { demo, normal, providers, open, port } = harness()
  const original = normal.readRaw()
  expect(() => open().resetDemo(0, true)).toThrow(WorkspaceError)
  const store = openWorkspace(demo, providers)
  const revision = store.getState().workspace.revision
  expect(() => store.resetDemo(revision, false)).toThrow(WorkspaceError)
  store.preview(snack, revision).commit()
  const changed = demo.readRaw()
  expect(() => store.resetDemo(revision, true)).toThrow(WorkspaceError)
  port.setItem.mockImplementationOnce(() => { throw new Error('write') })
  expect(() => store.resetDemo(revision + 1, true)).toThrow(WorkspaceError)
  expect(demo.readRaw()).toBe(changed)
  expect(store.getState().workspace.transactions).toHaveLength(6)
  expect(store.resetDemo(revision + 1, true).workspace.transactions).toHaveLength(5)
  expect(normal.readRaw()).toBe(original)
})
