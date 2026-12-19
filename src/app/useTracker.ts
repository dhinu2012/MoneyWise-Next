import { useEffect, useState, useSyncExternalStore } from 'react'
import type { Command } from '../application/commands'
import {goals} from '../domain/accounts'
import {followUp} from '../application/guidance'
import {displayDate} from '../application/overview'
import {walletNames} from './Sheet'
import { progress } from '../domain/points'
import { badges } from '../application/personal'
import { FinancialError, formatMoney } from '../domain/money'
import { localToday } from '../domain/dates'
import type { Transaction } from '../domain/model'
import { repository, WorkspaceError } from '../storage/repository'
import type { Mode } from '../storage/repository'
import { openWorkspace } from '../store/workspace'

export type Editor = { kind: 'entry', entry?: Transaction, type?: Transaction['type'], purchase?: { price: number, note: string, categoryId: string } }
  | { kind: 'goal', goalId?:string,additional?:boolean } | { kind: 'reserve',goalId?:string } | { kind: 'release',goalId?:string } | { kind: 'plan' }
export type Action = (command:Command,text:string,onSaved?:()=>void)=>string
export type Store = ReturnType<typeof openWorkspace>
export type Saved = ReturnType<Store['getState']>

export type Notice = {
  win?:{title:string,amount:string}
  gain:number, levelUp:number, id:string, text:string, undo:boolean, effect:string, mark:number, badge:string, row:string
}
const modeKey = 'moneywise:tab:demo'

function initialMode(): Mode {
  try { return sessionStorage.getItem(modeKey) === 'true' ? 'demo' : 'normal' }
  catch { return 'normal' }
}

function start(mode: Mode = initialMode()) {
  try {
    return { mode, store: openWorkspace(repository(mode)), error: null }
  } catch (error) {
    if (!(error instanceof WorkspaceError)) throw error
    return { mode, store: null, error }
  }
}

export function downloadOriginal(mode: Mode) {
  const raw = repository(mode).readRaw()
  if (raw === null) throw new WorkspaceError('stale')
  const anchor = document.createElement('a')
  anchor.href = URL.createObjectURL(new Blob([raw], { type: 'text/plain' }))
  anchor.download = 'moneywise-original.txt'
  anchor.click()
  setTimeout(() => URL.revokeObjectURL(anchor.href), 1000)
}

function noData() { return null }
function noSubscription() { return () => {} }

export function useTracker() {
  const [session, setSession] = useState(start)
  const { store, mode } = session
  const data = useSyncExternalStore(store?.subscribe ?? noSubscription, store?.getState ?? noData)
  const [problem, setProblem] = useState<WorkspaceError | null>(session.error)
  const [today, setToday] = useState(() => localToday(new Date()))
  const [editor, edit] = useState<Editor | null>(null)
  const [notice, setNotice] = useState<Notice | null>(null)

  const [review,setReview]=useState<{lines:string[],submit:()=>void,error:string}|null>(null)
  function ask(lines:string[],commit:()=>void){
    setReview({lines,error:'',submit:()=>{
      try{commit(); setReview(null)}
      catch(e){
        if(e instanceof WorkspaceError && ['stale','unsupported','malformed'].includes(e.code)) setProblem(e)
        const error=e instanceof WorkspaceError||e instanceof FinancialError?e.message:'Could not save. Check the records.'
        setReview(r=>r && {...r,error})
      }
    }})
  }
  useEffect(()=>{
    function leave(){setNotice(n=>n?.undo?n:null);setReview(null)}
    window.addEventListener('hashchange',leave)
    return ()=>window.removeEventListener('hashchange',leave)
  },[])
  useEffect(() => store?.watch(setProblem), [store])
  useEffect(() => {
    let timer: number
    function update() {
      window.clearTimeout(timer)
      const now = new Date()
      setToday(localToday(now))
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      timer = window.setTimeout(update, midnight.getTime() - now.getTime() + 10)
    }
    update()
    document.addEventListener('visibilitychange', update)
    window.addEventListener('focus', update)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', update)
      window.removeEventListener('focus', update)
    }
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), notice.win || notice.levelUp || notice.undo || notice.row ? 8000 : 2800)
    return () => window.clearTimeout(timer)
  }, [notice])

  function switchMode(target: Mode) {
    if (editor) return
    if (target !== mode) {
      try {
        if (target === 'demo') sessionStorage.setItem(modeKey, 'true')
        else sessionStorage.removeItem(modeKey)
      } catch {
        setProblem(new WorkspaceError('unavailable'))
        return
      }
      location.hash = '#/home'
      window.scrollTo(0, 0)
    }
    const next = start(target)
    setSession(next)
    setProblem(next.error)
    setNotice(null)
  }

  function resetDemo(clear:()=>void) {
    if (mode !== 'demo' || problem || !store || !data) return
    ask(['Reset this fictional demo? Your own records stay unchanged.'],()=>{
      saved(store.resetDemo(data.workspace.revision, true), 'Demo reset')
      clear()
    })
  }

  function open(next: Editor) {
    if (problem || !store) return
    window.history.pushState({ editor: true }, '')
    setNotice(null)
    edit(next)
  }

  function close() {
    edit(null)
    if (window.history.state?.editor) window.history.back()
  }

  function saved(state: Saved, text: string) {
    close()
    if (!state.event) return
    const {kind,id}=state.event
    const row=(kind==='add'||kind==='post')?state.workspace.transactions.at(-1):null
    const awards=data && !['restore','resetDemo','undo'].includes(kind)
      ? state.workspace.achievementEvents.slice(data.workspace.achievementEvents.length) : []
    const mark=Number(awards.filter(a=>a.kind==='milestone').at(-1)?.periodKey ?? 0)
    const badge=awards.find(a=>a.kind!=='milestone')
    const prior=progress(data?.workspace??state.workspace),current=progress(state.workspace)
    const gain=['restore','resetDemo','undo'].includes(kind)?0:current.total-prior.total
    const reached=kind==='complete'?state.workspace.completedGoals?.at(-1):
      goals(state.workspace).find(g=>awards.some(a=>a.key==='goal:'+g.id+':100'))
    const win=reached?{title:reached.title||'your goal',amount:formatMoney(reached.reservedPaise)}:null
    setNotice({...(win&&{win}),gain,levelUp:gain && current.level>prior.level?current.level:0,id,text,undo:kind==='delete',effect:row?.type ?? kind,row:row?.id??'',mark,
      badge:badge?badges[badge.kind]??'':''})
  }

  function undo() {
    if (!store) return
    try {
      saved(store.undoDelete(), 'Transaction restored')
    } catch (error) {
      if (!(error instanceof WorkspaceError)) throw error
      setProblem(error)
      setNotice(null)
    }
  }

  const act: Action = (command,text,onSaved) => {
    if(!store || problem || !data) return 'Reopen the latest records first.'
    try {
      const change=store.preview(command,data.workspace.revision)
      if(change.needsConfirmation){
        const due=command.kind==='post'?data.workspace.templates.find(t=>t.id===command.id):undefined
        const reached=command.kind==='complete'?[data.workspace.goal,...data.workspace.otherGoals].find(g=>g?.id===command.id):null
        const reason=reached?'Complete '+(reached.title||'this goal')+'? '+formatMoney(reached.reservedPaise)+' stays saved. No purchase or wallet change. You can release it later in My goals.':
          command.kind==='removeDebt'?'Delete this record and every linked repayment?':
          command.kind==='removeTemplate'?'Delete schedule and keep all posted entries?':
          command.kind==='archive'?'Archive this category? Past entries keep their category.':
          command.kind==='removeBudget'?'Remove this limit? Your expense history stays.':
          command.kind==='post'?'Record '+(due?.type==='income'?'money received':'payment')+' for '+displayDate(command.date)+'?':
          command.kind==='transfer'?'Move money from '+walletNames[command.from]+' to '+walletNames[command.to]+'?':command.kind==='shift'?'Move savings between goals?':
          command.kind==='repay'?'Record this repayment once?':command.kind==='debt'&&command.direction==='lend'?'Save money lent?':'Save borrowed money?'
        const detail=change.releases.map(r=>r.title+' · release '+formatMoney(r.release)+' · keep '+formatMoney(r.remaining))
        ask([reason,...(due?[formatMoney(due.amountPaise)+' · '+walletNames[due.wallet]]:[]),...('amountPaise' in command?[formatMoney(command.amountPaise)]:[]),...detail,
          'Total money after saving '+formatMoney(change.balance)],()=>{saved(change.commit(true),text);onSaved?.()})
      } else {
        saved(change.commit(),text)
        onSaved?.()
      }
      return ''
    } catch(error) {
      if(error instanceof WorkspaceError && ['stale','unsupported','malformed'].includes(error.code)) setProblem(error)
      return error instanceof WorkspaceError || error instanceof FinancialError ? error.message : 'Check your entries and retry.'
    }
  }
  const suggestion=data&&notice?.row&&!problem?followUp(data.workspace,notice.row,today):undefined
  function respond(){
    if(!store||!data||!suggestion)return
    if(suggestion.kind==='save'){open({kind:'reserve'});return}
    const {paid,prior,plan}=suggestion
    const revision=data.workspace.revision
    ask(['Was '+formatMoney(paid)+' part of your upcoming costs?',
      'Reduce unpaid costs from '+formatMoney(prior)+' to '+formatMoney(plan.remainingEssentialPaise)+'? Your expense is already saved.',
      'For a different amount, cancel and edit Spending plan.'],()=>{
      saved(store.preview({kind:'plan',plan},revision).commit(),'Upcoming costs updated')
    })
    setNotice(null)
  }
  return { suggestion,respond,dismiss:()=>setNotice(null),review:review && {...review,close:()=>setReview(null)},act, store, mode, switchMode, resetDemo, data, today, problem, setProblem,
    retry: () => switchMode(mode), open, editor, close, notice, saved, undo }
}
