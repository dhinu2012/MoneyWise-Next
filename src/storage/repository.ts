import { ordinal } from '../domain/dates'
import type { Workspace } from '../domain/model'
import { add } from '../domain/money'
import { emptyWorkspace, workspaceSchema, migrate } from '../domain/workspace'

export type Mode = 'normal' | 'demo'
type StoragePort = Pick<Storage, 'getItem' | 'setItem'>

const recovery = {
  unavailable: 'Enable browser storage and retry before recording anything.',
  quota: 'Keep your draft. Free browser storage and retry.',
  write: 'Keep your draft. Check storage permissions and retry.',
  malformed: 'Preserve a private copy of the original text before recovering the workspace.',
  unsupported: 'Open the original data with a compatible MoneyWise version.',
  stale: 'Reload the latest workspace and reopen your edit.',
  confirmation: 'Review the release or deletion and explicitly confirm it.',
  cancelled: 'Open a fresh preview to continue.',
  expired: 'Undo is no longer available. Review history before re-entering the record.',
}

export class WorkspaceError extends Error {
  constructor(readonly code: keyof typeof recovery) {
    super(recovery[code])
  }
}

function snapshot(workspace: Workspace, raw: string | null, today: string) {
  ordinal(today)
  const futureIds = workspace.transactions.filter(row => row.date > today).map(row => row.id)
  for(const item of [...workspace.transfers,...workspace.debts,...workspace.debts.flatMap(d=>d.payments)])
    if(item.date>today)futureIds.push(item.id)
  return { workspace, raw, futureIds }
}

export function repository(mode: Mode, storage: () => StoragePort = () => window.localStorage) {
  const key = 'moneywise:workspace:' + mode + ':v1'

  function readRaw() {
    try {
      return storage().getItem(key)
    } catch {
      throw new WorkspaceError('unavailable')
    }
  }

  function load(today: string) {
    const raw = readRaw()
    let workspace = emptyWorkspace()
    if (raw !== null) {
      let data: unknown
      try {
        data = JSON.parse(raw)
      } catch {
        throw new WorkspaceError('malformed')
      }
      if (data && typeof data === 'object' && 'schemaVersion' in data && data.schemaVersion !== 1 && data.schemaVersion !== 2) {
        throw new WorkspaceError('unsupported')
      }
      try { workspace=migrate(data) } catch { throw new WorkspaceError('malformed') }
    }
    return snapshot(workspace, raw, today)
  }

  function write(next: Workspace, expectedRaw: string | null, today: string) {
    const current = load(today)
    if (current.raw !== expectedRaw || current.workspace.revision !== next.revision) {
      throw new WorkspaceError('stale')
    }
    const workspace = workspaceSchema.parse({ ...next, revision: add(next.revision, 1) })
    const raw = JSON.stringify(workspace)
    const result = snapshot(workspace, raw, today)
    if (readRaw() !== expectedRaw) throw new WorkspaceError('stale')
    try {
      storage().setItem(key, raw)
    } catch (error) {
      const quota = error instanceof Error && error.name === 'QuotaExceededError'
      throw new WorkspaceError(quota ? 'quota' : 'write')
    }
    return result
  }

  return { key, mode, load, write, readRaw }
}

export type Repository = ReturnType<typeof repository>
