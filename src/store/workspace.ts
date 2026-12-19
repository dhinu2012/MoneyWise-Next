import { combinePoints } from '../domain/points'
import { readBackup } from '../application/transfer'
import { createStore } from 'zustand/vanilla'
import { commandSchema, previewCommand } from '../application/commands'
import type { Command } from '../application/commands'
import { localToday } from '../domain/dates'
import type { Workspace } from '../domain/model'
import { demoWorkspace } from '../fixtures/demo'
import { WorkspaceError } from '../storage/repository'
import type { Repository } from '../storage/repository'

type Providers = { clock: () => Date, uuid: () => string }
function newRecordId() {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  // Plain HTTP on a local network can save records but cannot call randomUUID.
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
}

const defaults: Providers = { clock: () => new Date(), uuid: newRecordId }

type Published = {
  workspace: Workspace
  futureIds: string[]
  event: { id: string, kind: Command['kind'] | 'undo' | 'resetDemo' | 'restore' } | null
}

function freeze<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const child of Object.values(value)) freeze(child)
    Object.freeze(value)
  }
  return value
}

// Opening a broken repository throws a typed recovery error before exposing any write capability.
export function openWorkspace(repo: Repository, providers: Providers = defaults) {
  const { clock, uuid } = providers
  const opened = clock()
  const today = localToday(opened)
  let saved = repo.load(today)
  if (repo.mode === 'demo' && saved.raw === null) {
    saved = repo.write(demoWorkspace(opened), null, today)
  }
  const store = createStore<Published>(() => freeze({
    workspace: saved.workspace, futureIds: saved.futureIds, event: null,
  }))
  let undo: { prior: Workspace, revision: number, expires: number } | undefined

  function checkFresh(expectedRevision: number) {
    const current = repo.load(localToday(clock()))
    if (current.raw !== saved.raw || current.workspace.revision !== expectedRevision) {
      throw new WorkspaceError('stale')
    }
    return current.workspace
  }

  function publish(proposed: Workspace, kind: NonNullable<Published['event']>['kind'], now: Date) {
    const prior = saved.workspace
    const event = { id: uuid(), kind }
    saved = repo.write(proposed, saved.raw, localToday(now))
    undo = kind === 'delete'
      ? { prior, revision: saved.workspace.revision, expires: now.getTime() + 8000 }
      : undefined
    const state = freeze({ workspace: saved.workspace, futureIds: saved.futureIds, event })
    store.setState(state, true)
    return state
  }

  function preview(input: Command, expectedRevision: number) {
    const current = checkFresh(expectedRevision)
    const command = commandSchema.parse(input)
    const now = clock()
    const context = { today: localToday(now), now: now.toISOString(), newId: uuid() }
    const initial = freeze(previewCommand(current, command, context))
    let cancelled = false
    function commit(confirmed = false) {
      if (cancelled) throw new WorkspaceError('cancelled')
      const latest = checkFresh(expectedRevision)
      const time = clock()
      const result = previewCommand(latest, command, {
        ...context, today: localToday(time), now: time.toISOString(),
      })
      if (result.needsConfirmation && confirmed !== true) throw new WorkspaceError('confirmation')
      return publish(result.proposed, command.kind, time)
    }
    return { ...initial, commit, cancel() { cancelled = true } }
  }

  function prepareRestore(raw:string,revision:number) {
    checkFresh(revision)
    const data=readBackup(raw,repo.mode,localToday(clock()))
    return { count:data.workspace.transactions.length, goal:data.workspace.goal?.title ?? (data.workspace.goal?'My savings':null),
      completedGoalCount:data.workspace.completedGoals?.length??0,exportedAt:data.exportedAt,summary:data.summary,
      replace(confirmed:boolean) {
        if(confirmed!==true)throw new WorkspaceError('confirmation')
        checkFresh(revision)
        const now=clock()
        const {workspace}=readBackup(raw,repo.mode,localToday(now))
        return publish({...workspace,revision,points:combinePoints(saved.workspace,workspace)},'restore',now)
      },
    }
  }

  function resetDemo(expectedRevision: number, confirmed: boolean) {
    if (repo.mode !== 'demo' || confirmed !== true) throw new WorkspaceError('confirmation')
    checkFresh(expectedRevision)
    const now = clock()
    return publish({ ...demoWorkspace(now), revision: expectedRevision }, 'resetDemo', now)
  }

  function undoDelete() {
    const now = clock()
    if (!undo || now.getTime() >= undo.expires || now.getTime() < undo.expires - 8000) {
      throw new WorkspaceError('expired')
    }
    checkFresh(undo.revision)
    return publish({ ...undo.prior, revision: undo.revision }, 'undo', now)
  }

  // Reopen after external edits. Never replace an active draft from a storage event.
  function watch(onProblem: (error: WorkspaceError) => void) {
    function check() {
      try {
        checkFresh(saved.workspace.revision)
      } catch (error) {
        if (!(error instanceof WorkspaceError)) throw error
        onProblem(error)
      }
    }
    function onStorage(event: StorageEvent) {
      if (event.key === null || event.key === repo.key) check()
    }
    window.addEventListener('storage', onStorage)
    document.addEventListener('visibilitychange', check)
    return () => {
      window.removeEventListener('storage', onStorage)
      document.removeEventListener('visibilitychange', check)
    }
  }

  return {
    mode: repo.mode, getState: store.getState, getInitialState: store.getInitialState,
    subscribe: store.subscribe, preview, undoDelete, resetDemo, prepareRestore, watch,
  }
}
