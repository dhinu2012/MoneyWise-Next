import type { Debt, Workspace, Wallet } from './model'
import { add, subtract, FinancialError } from './money'
import { totals } from './ledger'

export const wallets = ['general','cash','digital'] as const
export const walletNames = { general:'General', cash:'Cash', digital:'Digital' }
export function goals(w:Workspace) { return w.goal ? [w.goal,...w.otherGoals] : [] }
// Active goals retain their priority. Completed balances are still protected.
export function protectedGoals(w:Workspace) { return [...goals(w),...w.completedGoals??[]] }
export function goalSymbol(title=''){
  if(/headphone|earbud/i.test(title))return 'headphones'
  if(/book|study|school/i.test(title))return 'book'
  if(/bike|cycle/i.test(title))return 'bike'
  return 'star'
}
export function outstanding(d:Debt) {
  return d.payments.reduce((n,p)=>subtract(n,p.amountPaise),d.amountPaise)
}
export function accounts(w:Workspace) {
  const balances = {general:0,cash:0,digital:0}
  let owed=0, due=0, debtIn=0, debtOut=0
  function move(wallet:Wallet,delta:number) {
    balances[wallet]=add(balances[wallet],delta)
  }
  for(const t of w.transactions) move(t.wallet??'general',t.type==='income'?t.amountPaise:-t.amountPaise)
  for(const d of w.debts){
    const left=outstanding(d)
    if(left<0)throw new FinancialError('amount','Repayments exceed principal.')
    const borrowed=d.direction==='borrow'
    if(borrowed)owed=add(owed,left)
    else due=add(due,left)
    const paid=subtract(d.amountPaise,left)
    debtIn=add(debtIn,borrowed?d.amountPaise:paid)
    debtOut=add(debtOut,borrowed?paid:d.amountPaise)
    move(d.wallet,borrowed?d.amountPaise:-d.amountPaise)
    for(const p of d.payments)move(p.wallet,borrowed?-p.amountPaise:p.amountPaise)
  }
  for(const t of w.transfers){move(t.from,-t.amountPaise);move(t.to,t.amountPaise)}
  const ordinary=totals(w.transactions)
  const balance=add(ordinary.balance,subtract(debtIn,debtOut))
  if(wallets.reduce((n,k)=>add(n,balances[k]),0)!==balance)throw new FinancialError('allocation','Wallet totals do not match.')
  const reserved=protectedGoals(w).reduce((n,g)=>add(n,g.reservedPaise),0)
  const available=Math.max(0,subtract(balance,owed))
  return {...ordinary,balance,balances,owed,due,debtIn,debtOut,available,reserved}
}

export function distribute(w:Workspace,available:number){
  let left=available
  return protectedGoals(w).map(g=>{
    const reservedPaise=Math.max(0,Math.min(g.targetPaise,g.reservedPaise,left))
    left=subtract(left,reservedPaise)
    return {...g,reservedPaise}
  })
}
export function changes(w:Workspace,after:Workspace['otherGoals']){
  return protectedGoals(w).map((g,i)=>{
    const remaining=after.find(a=>a.id===g.id)?.reservedPaise??0
    return {id:g.id,title:g.title||'Goal '+(i+1),remaining,release:subtract(g.reservedPaise,remaining)}
  }).filter(x=>x.release>0)
}
export function capacity(w:Workspace,goal:Workspace['goal']){
  const a=accounts(w)
  return Math.min(subtract(a.available,a.reserved),goal?subtract(goal.targetPaise,goal.reservedPaise):0)
}

export function principalRows(w:Workspace){
  return w.debts.flatMap(d=>{
    const borrowed=d.direction==='borrow'
    return [{id:d.id,label:d.label,date:d.date,wallet:d.wallet,amountPaise:d.amountPaise,
      type:borrowed?'Borrowed in':'Lent out'},...d.payments.map(p=>({...p,label:d.label,type:borrowed?'Repaid out':'Repaid in'}))]
  })
}
