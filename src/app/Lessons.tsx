import type { Action } from './useTracker'
import { Safety } from './Safety'
import { PowerBars } from './VisualArt'
import { useState } from 'react'
import { comparison, prices, risk, simulated } from '../application/scenarios'

function Timing() {
  const [start,a]=useState('2027-01')
  const [later,b]=useState('2032-01')
  const [end,c]=useState('2041-12')
  const [cash,d]=useState('500')
  const [annual,e]=useState('8')
  const results=comparison(start,later,end,cash,annual)
  return <>
    <div className="story">
      <p>Compare two starting months with the same end month. Both include a payment at the end of each selected month.</p>
      <div className="pair">
        <label>Start A<input type="month" value={start} onChange={x=>a(x.target.value)}/></label>
        <label>Start B<input type="month" value={later} onChange={x=>b(x.target.value)}/></label>
      </div>
      <label>End month<input type="month" value={end} onChange={x=>c(x.target.value)}/></label>
      <div className="pair">
        <label>Monthly amount (₹)<input inputMode="decimal" value={cash} onChange={x=>d(x.target.value)}/></label>
        <label>Comparison rate (%)<input value={annual} onChange={x=>e(x.target.value)}/></label>
      </div>
      {results ? results.map((r,i)=><div className="projection" key={i}>
        <b>{i?'B':'A'} · {r.months} months</b><span>Paid in {simulated(r.contributions)}</span>
        <strong>{simulated(r.value)}</strong>
        <span>Change {simulated(r.gain)}</span>
      </div>):<p role="alert">Use months in YYYY-MM format spanning 1–360 payments, ₹0–₹1 lakh and −50% to 30%.</p>}
      <small>Earlier starts also mean more contributions. Both examples compound monthly. Longer exposure can increase losses.</small>
    </div>
  </>
}

const types=[
  ['Savings account','Bank deposits usually allow quick withdrawals. Interest may lag rising prices. Access depends on bank rules.'],
  ['Fixed deposit','A bank holds money for a term at a stated rate. Early withdrawal may reduce interest or be restricted. Inflation can erode value.'],
  ['Stocks','A share represents ownership in a company. Prices can fall sharply. Selling depends on market hours and buyers.'],
  ['Mutual funds','A pool holds assets for many investors. Risk varies with the holdings. Redemption can take time and fees or lock-ins may apply.'],
  ['Gold','A physical asset whose price can fall. Selling takes a buyer, and storage, purity and resale costs affect proceeds.'],
]
export function Lessons({act,earned,topic}:{topic:string,act:Action,earned:boolean}){
  const [cash,setCash]=useState('1000')
  const [cost,setCost]=useState('1000')
  const [annual,setAnnual]=useState('5')
  const [years,setYears]=useState('10')
  const outcomes=risk(cash)
  const result=prices(cost,annual,years)
  return <section className="story lessons">
    {topic==='Start earlier'&&<Timing/>}
    {topic==='What if it loses value?'&&<>
      <label>Fictional amount (₹)<input inputMode="decimal" value={cash} onChange={e=>setCash(e.target.value)}/></label>
      <p>Three possible one-year outcomes. No probability is assigned to any row.</p>
      {outcomes ? outcomes.map(o=><div className="line" key={o.rate}><span>{o.rate*100}% · change {simulated(o.gain)}</span><strong>{simulated(o.value)}</strong></div>) :
        <p role="alert">Enter ₹0–₹1 lakh.</p>}
    </>}
    {topic==='Ways to save and invest'&&<>
      {types.map(([name,text])=><div key={name}><h3>{name}</h3><p>{text}</p></div>)}
      <a href="https://investor.sebi.gov.in/" target="_blank" rel="noreferrer">SEBI Investor education ↗</a>
    </>}
    {topic==='Prices rise over time'&&<>
      <div className="story">
        <label>Price today (₹)<input inputMode="decimal" value={cost} onChange={e=>setCost(e.target.value)}/></label>
        <div className="pair">
          <label>Inflation (%)<input inputMode="decimal" value={annual} onChange={e=>setAnnual(e.target.value)}/></label>
          <label>Years ahead<input inputMode="numeric" value={years} onChange={e=>setYears(e.target.value)}/></label>
        </div>
        {result ? <>
          <PowerBars
            todayLabel={`₹${cost}`}
            futureLabel={simulated(result.purchasingPower)}
            powerRatio={result.futurePrice && Number(cost) > 0 ? (Number(cost) * 100) / result.futurePrice : 0}
            years={years}
          />
          <p>₹{cost} today could cost <strong>{simulated(result.futurePrice)}</strong> in {years} years at {annual}% annual inflation.</p>
          <p>₹{cost} then would buy what <strong>{simulated(result.purchasingPower)}</strong> buys today.</p>
        </> : <p role="alert">Use ₹0–₹1 lakh, 0–20% and 1–30 whole years.</p>}
      </div>
    </>}
    <Safety topic={topic} act={act} earned={earned}/>
  </section>
}
