import {lazy,Suspense,useState} from 'react'
import type { Action,Editor } from './useTracker'
import type { Workspace } from '../domain/model'
const FinanceTools=lazy(()=>import('./FinanceTools'))
export function Disclosure(props:{tool:string,workspace:Workspace,act:Action,today:string,open:(e:Editor)=>void}){
  const [used,set]=useState(false)
  return <details className="setting extra" onToggle={e=>{if(e.currentTarget.open)set(true)}}>
    <summary>{props.tool}</summary>
    {used && <Suspense fallback={<p>Opening…</p>}><FinanceTools {...props}/></Suspense>}
  </details>
}
