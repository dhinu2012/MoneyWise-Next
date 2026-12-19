import {Choice} from './Choice'
import type { DraftPlan } from '../application/planner'
export function Assumptions({ fields, change }: { fields: DraftPlan, change: (next: DraftPlan) => void }) {
  function input(key: keyof DraftPlan) {
    return { value: fields[key], onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      change({ ...fields, [key]: event.target.value, ...(key === 'mode' && event.target.value === 'irregular' && { next: '' }) }) }
  }
  const options = <><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option></>
  return <>
    <label>Allowance schedule<Choice {...input('mode')}>{options}<option value="irregular">Irregular or unknown</option></Choice></label>
    {fields.mode !== 'irregular' && <label>Next allowance date (optional)<input type="date" {...input('next')} />
      <small>Plan until then, or leave blank to choose days.</small></label>}
    <label>How much can you save after costs? (₹, optional)<input inputMode="decimal" {...input('net')} /></label>
    {fields.net && <label>Saving frequency<Choice {...input('cadence')}><option value="total">Total by deadline</option>{options}</Choice></label>}
    {fields.net && fields.cadence !== 'total' && <label>First saving date<input type="date" {...input('first')} /></label>}
    <details><summary>Expected pocket money (optional)</summary><label>Expected allowance (₹, optional)<input inputMode="decimal" {...input('expected')} /></label></details>
    <small>Estimates don’t move money.</small>
  </>
}
