import {Choice} from './Choice'
import {Confirmation} from './Sheet'
import {useState} from 'react'
import {initialPractice,portfolio,type Practice} from '../domain/practice'
import {loadPractice,storePractice} from '../storage/practice'
import type {Mode} from '../storage/repository'
import {formatMoney as money} from '../domain/money'
export default function Sandbox({mode}:{mode:Mode}){
  const [reset,ask]=useState(false)
  const [start]=useState(()=>loadPractice(mode))
  const [draft,set]=useState(start.value)
  const [status,report]=useState(start.issue)
  const result=portfolio(draft)
  function change(value:Practice){set(value);report(start.issue)}
  function save(reset:boolean){
    const value=reset?initialPractice:draft
    try{storePractice(mode,value);set(value);report(reset?'Practice reset':'Practice saved separately')}
    catch{report('Practice could not be saved. Your money stays unchanged.')}
  }
  return <section className="story practice">
    <h2>Fictional portfolio</h2>
    <p>Start with {money(result.capital)} of fictional money. Your wallets won’t change.</p>
    <label>How much goes to Comet?<input type="range" min="0" max="100" value={draft.weight} onChange={e=>change({...draft,weight:Number(e.target.value)})}/></label>
    <div className="mix"><span className={draft.weight>0 && draft.weight<100 ? 'split' : undefined} style={{width:draft.weight+'%'}}/></div>
    <div className="line"><b>Comet · {draft.weight}%</b><b>Harbour · {result.other}%</b></div>
    <label>Fictional market<Choice value={draft.path} onChange={e=>change({...draft,path:e.target.value as Practice['path']})}>
      <option value="mixed">Opposite directions</option><option value="fall">Both fall</option><option value="flat">Unchanged</option><option value="rise">Both rise</option></Choice></label>
    <label>Years · {draft.years}<input aria-label="Practice years" type="range" min="1" max="10" value={draft.years} onChange={e=>change({...draft,years:Number(e.target.value)})}/></label>
    <div className="projection" aria-live="polite">
      Fictional final value<strong>{money(result.total)}</strong>
      <b>{result.change<0?'Loss':result.change>0?'Gain':'No change'} · {money(result.change)}</b>
      <div className="line">Comet · {result.a}% a year<span>{money(result.left)}</span></div>
      <div className="line">Harbour · {result.b}% a year<span>{money(result.right)}</span></div>
    </div>
    <p>Each holding compounds yearly at the selected fictional rate. No rebalancing, fees or taxes. Future returns are uncertain.</p>
    <p>A mix can soften a loss but both assets can decline together. Comet has larger swings in these examples. A higher possible gain may come with a larger loss. Change the years and compare how both outcomes build up.</p>
    <div className="actions"><button className="outline" onClick={()=>save(false)}>Save practice</button>
      <button className="text-button" onClick={()=>ask(true)}>Reset practice</button></div>
    {reset && <Confirmation lines={['Reset only this fictional portfolio?']} close={()=>ask(false)} submit={()=>{save(true);ask(false)}}/>}
    <p role="status">{status}</p>
  </section>
}
