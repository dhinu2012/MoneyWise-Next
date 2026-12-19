import { Segmented } from './Segmented'
import { Choice } from './Choice'
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useMoneyKeys } from './MoneyKeys'
import { CalendarDays, Check, X } from 'lucide-react'
import { categoryIcon, entryLabel } from './categoryDisplay'
import { m, useReducedMotion } from 'motion/react'
import type { Command } from '../application/commands'
import { amountInput, overview } from '../application/overview'
import { capacity,protectedGoals,wallets } from '../domain/accounts'
import type { Wallet } from '../domain/model'
import {walletNames} from './Sheet'
import { suggestions } from '../application/personal'
import { entryChoices } from '../application/entryChoices'
import { Assumptions } from './Assumptions'
import { assumptions, buildPlan } from '../application/planner'
import {planSummary} from '../domain/planning'
import { validDate } from '../domain/dates'
import { formatMoney, parseMoney, FinancialError } from '../domain/money'
import { WorkspaceError } from '../storage/repository'
import type { Editor, Saved, Store } from './useTracker'

type Props = {
  editor: Editor
  store: Store
  today: string
  close: () => void
  saved: (state: Saved, text: string) => void
  problem: WorkspaceError | null
  report: (error: WorkspaceError) => void
}

type Review = { action: ReturnType<Store['preview']>, message: string, deleting: boolean }

function checkMoney(value: string, allowZero: boolean) {
  try {
    parseMoney(value, allowZero)
    return ''
  } catch {
    if(!value.trim() || Number(value)<=0)return allowZero?'Enter ₹0 or more':'Enter an amount above ₹0'
    if(Number(value)>1000000)return 'Enter ₹10,00,000 or less'
    return 'Use digits and up to two decimal places, like 30.50'
  }
}

export function EditorDialog({ editor, store, today, close, saved, problem, report }: Props) {
  const [original] = useState(() => store.getState().workspace)
  const { plan } = original
  const goalId='goalId' in editor?editor.goalId:undefined
  const goal=editor.kind==='goal' && editor.additional?null:goalId?protectedGoals(original).find(g=>g.id===goalId):original.goal
  const entry = editor.kind === 'entry' ? editor.entry : undefined
  const purchase = editor.kind === 'entry' ? editor.purchase : undefined
  const isEntry = editor.kind === 'entry'
  const isPlan = editor.kind === 'plan'
  const [fields, change] = useState(() => assumptions(plan))
  const [days, setDays] = useState(plan && 'manualDays' in plan.horizon ? String(plan.horizon.manualDays) : '')
  const isGoal = editor.kind === 'goal'
  const initialType = entry?.type ?? (isEntry ? editor.type : undefined) ?? 'expense'
  const [type, setType] = useState<'income' | 'expense'>(initialType)
  const options = useMemo(() => isEntry ? entryChoices(original, type, entry?.categoryId) : null,
    [isEntry, original, type, entry?.categoryId])
  const repeats = useMemo(()=>isEntry && !entry && !purchase ? suggestions(original,type):[],[isEntry,entry,purchase,original,type])
  const [showRepeats,toggleRepeats] = useState(false)
  const [wallet,setWallet]=useState<Wallet>(entry?.wallet??'general')
  const [category, setCategory] = useState(entry?.categoryId ?? purchase?.categoryId ?? '')
  const [value, setValue] = useState(() => {
    if (purchase) return amountInput(purchase.price)
    if (isPlan) return amountInput(plan?.remainingEssentialPaise ?? 0)
    if (entry) return amountInput(entry.amountPaise)
    if (isGoal && goal) return amountInput(goal.targetPaise)
    return ''
  })
  const [date, setDate] = useState(isGoal ? goal?.deadline ?? '' : entry?.date ?? today)
  const [classification,classify] = useState(entry?.classification ?? 'unclassified')
  const [note, setNote] = useState(entry?.note ?? purchase?.note ?? '')
  const [title, setTitle] = useState(goal?.title ?? '')
  const [details, setDetails] = useState(Boolean(entry))
  const [dirty, setDirty] = useState(false)
  const [error, setError] = useState('')
  const [review, setReview] = useState<Review | null>(null)
  const [discard, setDiscard] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const amountId = useId()
  const [name,setName]=useState(entry?.name??'')
  const amount=useRef<HTMLInputElement>(null)
  const keys=useMoneyKeys(amount,value,v=>{
    setValue(v)
    setDirty(true)
    setError(v&&!v.endsWith('.')?checkMoney(v,isPlan):'')
  },!isPlan)
  const cancel = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()
  const blocked = problem?.code === 'stale' || problem?.code === 'malformed' || problem?.code === 'unsupported'
  const heading = {
    entry: entry ? 'Edit transaction' : 'Quick Add',
    goal: goal ? 'Edit goal' : 'Set a goal',
    plan: 'Spending plan', reserve: 'Add to savings', release: 'Use savings',
  }[editor.kind]
  const saveAmount = isEntry && !entry && value && !checkMoney(value, false)
    ? 'Save ' + formatMoney(parseMoney(value)) : 'Save'
  const submitLabel = isPlan ? 'Save plan' : isEntry && !entry ? saveAmount :
    isGoal && !goal ? 'Create goal' : isEntry || isGoal ? 'Save changes' : heading

  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    if(!isPlan)amount.current?.focus({ preventScroll: true })
    const viewport = window.visualViewport
    function resize() {
      element.style.setProperty('--available', (viewport?.height ?? window.innerHeight) + 'px')
      element.style.setProperty('--offset', (viewport?.offsetTop ?? 0) + 'px')
    }
    resize()
    viewport?.addEventListener('resize', resize)
    viewport?.addEventListener('scroll', resize)
    return () => {
      viewport?.removeEventListener('resize', resize)
      viewport?.removeEventListener('scroll', resize)
      element.close()
    }
  }, [isPlan])

  useEffect(() => {
    if (discard || review) cancel.current?.focus()
    else if(!isPlan)amount.current?.focus({ preventScroll: true })
  }, [review, discard,isPlan])

  function back() {
    setError('')
    if (review) {
      review.action.cancel()
      setReview(null)
    } else if (discard) setDiscard(false)
    else if (dirty) setDiscard(true)
    else close()
  }

  useEffect(() => {
    function onBack() {
      if (dirty || review || discard) history.pushState({ editor: true }, '')
      back()
    }
    window.addEventListener('popstate', onBack)
    return () => window.removeEventListener('popstate', onBack)
  })

  function failed(reason: unknown) {
    if (reason instanceof WorkspaceError) {
      if (['stale', 'malformed', 'unsupported'].includes(reason.code)) report(reason)
      setError(reason.message)
    } else if (reason instanceof FinancialError) setError(reason.message)
    else setError('Check the amount, category and date. Your changes could not be saved.')
  }

  function propose(command: Command, message: string) {
    try {
      const action = store.preview(command, original.revision)
      if (action.needsConfirmation) {
        setReview({ action, message, deleting: command.kind === 'delete' || command.kind === 'deleteGoal' || isPlan })
      } else saved(action.commit(), message)
    } catch (reason) {
      failed(reason)
    }
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    setError('')
    if (blocked) return
    const invalid = checkMoney(value, isPlan)
    if (invalid) {
      amount.current?.focus()
      return setError(invalid)
    }
    const amountPaise = parseMoney(value, isPlan)
    if (isPlan) {
      try {
        propose({ kind: 'plan', plan: buildPlan(fields, days, amountPaise, today) }, 'Spending plan saved')
      } catch (reason) { failed(reason) }
      return
    }
    if ((isGoal || isEntry) && !validDate(date)) {
      setDetails(true)
      return setError('Choose a valid calendar date.')
    }
    if (isEntry) {
      if (!category) return setError('Choose a category.')
      if (date > today) {
        setDetails(true)
        return setError('Choose today or an earlier date.')
      }
      const fields = {
        amountPaise, categoryId: category, type, date,wallet,
        ...(name.trim()&&{name:name.trim()}),
        ...(note.trim() && { note: note.trim() }),
        ...(type === 'expense' && { classification }),
      }
      if (entry) propose({ kind: 'edit', id: entry.id, ...fields }, 'Transaction updated')
      else propose({ kind: 'add', ...fields }, formatMoney(amountPaise) + (type === 'income' ? ' received' : ' spent — saved'))
    } else if (isGoal) {
      propose({ kind: 'goal',goalId,additional:editor.kind==='goal'&&editor.additional, targetPaise: amountPaise, deadline: date, ...(title.trim() && { title: title.trim() }) },
        goal ? 'Goal updated' : 'Goal created')
    } else {
      propose({ kind: editor.kind, goalId, amountPaise }, formatMoney(amountPaise) + (editor.kind === 'reserve' ? ' reserved' : ' released'))
    }
  }

  function chooseType(next: typeof type) {
    if (next !== type) {
      setType(next)
      setCategory('')
      setDirty(true)
      setError('')
    }
  }

  const confirming = review || discard
  const allocation = editor.kind === 'reserve' ? overview(original, today) : null
  const amountToSave=allocation&&!checkMoney(value,false)?parseMoney(value):0
  const maximum = allocation?capacity(original,goal??null):goal?.reservedPaise
  return (
    <dialog ref={dialog} aria-labelledby="modal-title" onCancel={event => { event.preventDefault(); back() }}
      onClick={event => { if (event.target === dialog.current) back() }}>
      <m.div className="sheet" initial={reduced ? false : { y: 20, opacity: 0.94 }}
        animate={{ y: 0, opacity: 1 }} transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 38, mass: 0.85 }}>
        <div className="sheet-grabber" aria-hidden="true" />
        <div className="line sheet-title">
          <h2 id="modal-title">{store.mode === 'demo' && <small className="demo-label">Demo</small>}{discard ? 'Discard changes?' : review ? 'Review changes' : heading}</h2>
          <button className="icon-button" aria-label="Close" onClick={back}><X size={21} /></button>
        </div>
        {confirming ? <div className="decision">
          {discard && <p>Your edits have not been saved.</p>}
          {review && <>
            {review.deleting && <p>{isPlan ? 'Remove the planning period and upcoming costs?' : entry ? 'Delete this ' + formatMoney(entry.amountPaise) + ' ' + entry.type + '?' : 'Delete this savings goal?'}</p>}
            {review.action.release > 0 && <p>Release <strong>{formatMoney(review.action.release)}</strong> from your goals?
              </p>}
            {review && review.action.releases.map(r=><p key={r.id}>{r.title} · release {formatMoney(r.release)} · keep {formatMoney(r.remaining)}</p>)}
            <p>Balance after this change <strong>{formatMoney(review.action.balance)}</strong></p>
          </>}
          {(error || blocked) && <p role="alert">{error || problem?.message}</p>}
          <div className="actions">
            <button className="outline" ref={cancel} onClick={back}>{discard ? 'Keep editing' : 'Cancel'}</button>
            {discard ? <button className="danger" onClick={close}>Discard</button> :
              review && <button className="primary" disabled={blocked} onClick={() => {
                try { saved(review.action.commit(true), review.message) } catch (reason) { failed(reason) }
              }}>{review.deleting ? 'Confirm delete' : 'Confirm release'}</button>}
          </div>
        </div> : <form onSubmit={submit} noValidate onChange={() => {
          setDirty(true)
          // Validate while typing. Resizing the footer on blur can move a category mid-tap.
          setError(amount.current?.value ? checkMoney(amount.current.value, isPlan) : '')
        }}>
          <div className="fields">
            {isEntry && <Segmented
              label="Entry type"
              value={type}
              onChange={chooseType}
              options={[
                { value: 'expense', label: 'Spent' },
                { value: 'income', label: 'Received' },
              ]}
            />}
            {isGoal && <label>Goal name (optional)<input onFocus={keys.hide} maxLength={40} placeholder="e.g. Headphones"
              value={title} onChange={event => setTitle(event.target.value)} /></label>}
            {!isEntry && !isGoal && !isPlan && <p>{editor.kind==='reserve'?'Maximum for this goal':'Saved for this goal'} <strong>{formatMoney(maximum ?? 0)}</strong></p>}
            {allocation && (maximum??0) > allocation.funds.flexible &&
              <p>After upcoming costs, you can set aside {formatMoney(allocation.funds.flexible)}.</p>}
            {allocation && amountToSave>allocation.funds.flexible && amountToSave<=(maximum??0) &&
              <p className="warning" role="status">{formatMoney(planSummary(allocation.ledger.balance,allocation.funds.reserved+amountToSave,plan,today,allocation.funds.owed).uncoveredEssentials)} of upcoming costs would be left unpaid.</p>}
            {isPlan && <p>What’s still unpaid? Leave out loans and paid costs.</p>}
            <div className={isEntry ? 'amount-field amount-field-hero' : 'amount-field'}>
              <label htmlFor={amountId}>{isPlan ? 'Still need to pay' : isGoal ? 'Target amount' : 'Amount'} (₹)</label>
              <span className={isEntry ? 'amount-hero-wrap' : undefined}>
                {isEntry && <b className="amount-prefix" aria-hidden="true">₹</b>}
                <input id={amountId} ref={amount} className={isEntry ? 'amount-input entry-amount' : 'amount-input'} {...keys.props} autoComplete="off"
                  required placeholder={isEntry ? '0' : '0.00'} value={value} aria-invalid={Boolean(error && checkMoney(value, isPlan))}
                  onChange={event => setValue(event.target.value)} />
              </span>
            </div>
            {!isEntry&&keys.pad}
            {isEntry && <>
              <fieldset className="category-group">
                <legend>Category{Boolean(options?.recent.size) && <span className="muted"> · Recent first</span>}</legend>
                <div className="choices entry-categories">
                  {options?.choices.map(item => {
                    const Icon = categoryIcon(item.id, type === 'income')
                    return <button type="button" key={item.id} aria-pressed={category === item.id}
                      title={item.name}
                      onClick={() => { setCategory(item.id); setDirty(true); setError(value ? checkMoney(value, false) : '') }}>
                      <Icon size={18} className={options.recent.has(item.id) ? 'recent-icon' : undefined} aria-hidden />
                      <span>{entryLabel(item, options.choices)}</span>
                    </button>
                  })}
                </div>
              </fieldset>
              {keys.pad}
              <div className="entry-meta">
                <label>Name (optional)<input maxLength={40} value={name} onFocus={keys.hide}
                  placeholder={options?.choices.find(c=>c.id===category)?.name??'Use category name'} onChange={e=>setName(e.target.value)}/></label>
                <div className="entry-options">
                  <label>Wallet<Choice value={wallet} onChange={e=>setWallet(e.target.value as Wallet)}>{wallets.map(k=><option key={k} value={k}>{walletNames[k]}</option>)}</Choice></label>
                  <label>Date
                    <span className="entry-date">
                      <input type="date" aria-label="Date" required max={today} value={date} onChange={event => setDate(event.target.value)} />
                      {date === today && <span aria-hidden>Today <CalendarDays size={16}/></span>}
                    </span>
                  </label>
                </div>
              </div>
              <div className="minor">
              {repeats.length>0 && <div>
                <button type="button" className="text-button" aria-expanded={showRepeats}
                  onClick={()=>toggleRepeats(!showRepeats)}>Repeat</button>
                {showRepeats && <div className="repeat">{repeats.map(({row,count},i)=>
                  <button type="button" key={row.id} onClick={()=>{
                    setValue(amountInput(row.amountPaise));setCategory(row.categoryId);setDate(today)
                    setName(row.name??'');setWallet(row.wallet??'general');setNote(row.note??'');classify(row.classification??'unclassified');setDirty(true);setError('');toggleRepeats(false)
                  }}>{i===0?'Recent':count>1?'Frequent':'Previous'} · {original.categories.find(c=>c.id===row.categoryId)?.name} · {formatMoney(row.amountPaise)}</button>)}</div>}
              </div>}
              <details open={details} onToggle={event => setDetails(event.currentTarget.open)}>
                <summary onClick={e=>{
                  if(!details){
                    e.preventDefault()
                    keys.hide()
                    const panel=e.currentTarget.parentElement as HTMLDetailsElement
                    panel.open=true
                    setDetails(true)
                    panel.querySelector('input')?.focus()
                  }
                }}>{details?'Close details':note?'Edit note':type==='expense'?'+ Note & label':'+ Note'}</summary>
                <label>Note<input onFocus={keys.hide} maxLength={120} placeholder="e.g. Lunch" value={note} onChange={event => setNote(event.target.value)} /></label>
                {type==='expense' && <label>Expense label<Choice value={classification}
                  onChange={e=>classify(e.target.value as typeof classification)}>
                  <option value="unclassified">Not labelled</option><option value="need">Need</option><option value="want">Want</option>
                </Choice></label>}
              </details></div>
            </>}
            {isPlan && <Assumptions fields={fields} change={change} />}
            {isPlan && !fields.next && <label>Days including today
              <input required inputMode="numeric" placeholder="1–366" value={days} onChange={e => setDays(e.target.value)} />
              <span className="muted">No fixed date? Choose 1–366 days. This rolls forward daily.</span>
            </label>}
            {isGoal && <label>Deadline<input type="date" required value={date} onChange={event => setDate(event.target.value)} /></label>}
          </div>
          <div className="sheet-footer">
            {(blocked || error) && <p role="alert">{blocked ? 'Close this draft and reopen the latest records. ' + problem.message : error}</p>}
            <button type="submit" className="primary save-cta" disabled={blocked}>
              {isEntry && !entry && category && value && !checkMoney(value, false) && <Check size={18} aria-hidden="true" />}
              <span>{submitLabel}</span>
            </button>
            {isPlan && plan && <button type="button" className="danger" disabled={blocked}
              onClick={() => { setError(''); propose({ kind: 'plan', plan: null }, 'Spending plan removed') }}>Remove plan</button>}
            {(entry || (goal && isGoal)) && <button type="button" className="danger" disabled={blocked}
              onClick={() => { setError(''); propose(entry ? { kind: 'delete', id: entry.id } : { kind: 'deleteGoal',goalId },
                entry ? 'Transaction deleted' : 'Goal deleted') }}>
              {entry ? 'Delete entry' : 'Delete goal'}
            </button>}
          </div>
        </form>}
      </m.div>
    </dialog>
  )
}
