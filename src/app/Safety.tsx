import {Choice} from './Choice'
import { ScaleDiagram } from './VisualArt'
import { useState } from 'react'
import { mix } from '../application/scenarios'
import type { Action } from './useTracker'

export function Safety({act,earned,topic}:{topic:string,act:Action,earned:boolean}){
  const [weight,set]=useState(50)
  const [down,toggle]=useState(false)
  const [answer,choose]=useState('')
  const [issue,fail]=useState('')
  const result=mix(weight,down)
  return <>
    {topic==='Spread your money'&&<>
      <div className="story">
        <p>A loses 20%. B {down?'loses':'gains'} 10%. Slide to change the split.</p>
        <ScaleDiagram weight={weight} other={result.other} combined={result.result} down={down} />
        <label>How much goes to A?<input type="range" className="styled-range" min="0" max="100" value={weight} onChange={e=>set(Number(e.target.value))}/></label>
        <div className="line"><b>A · {weight}%</b><b>B · {result.other}%</b></div>
        <div className="mix"><span style={{width:weight+'%'}}/></div>
        <button className="outline" aria-pressed={down} onClick={()=>toggle(!down)}>Both assets fall</button>
        <div className="projection" aria-live="polite">Combined return<strong>{result.result}%</strong></div>
        <small>Each change is weighted by its share. A mix can still lose value. These examples are illustrative.</small>
      </div>
    </>}
    {topic==='Spot a scam'&&<>
      <div className="story">
        <p>Five fictional messages to question</p>
        <ul className="scam-cards">
          {[
            ['“Double your money, guaranteed.”', 'Large promised profits can hide losses.'],
            ['“You have five minutes.”', 'Pressure leaves little time to check.'],
            ['“I represent the regulator.”', 'A copied logo cannot prove identity.'],
            ['“Send your password or OTP.”', 'Keep private codes to yourself.'],
            ['“Join a secret investment group.”', 'Check registration through official sources with a trusted adult.'],
          ].map(([quote, why], i) => (
            <li className="scam-card" key={quote}>
              <span className="scam-flag-num" aria-hidden="true">{i + 1}</span>
              <div><strong>{quote}</strong><span>{why}</span></div>
            </li>
          ))}
        </ul>
        <a href="https://investor.sebi.gov.in/beware-of-investment.html" target="_blank" rel="noreferrer">SEBI guide to investment fraud ↗</a>
        <a href="https://investor.sebi.gov.in/" target="_blank" rel="noreferrer">SEBI Investor portal ↗</a>
        {earned?<p>Scam spotter earned</p>:<>
          <label>What is the warning in “Pay before this timer ends”?
            <Choice value={answer} onChange={e=>{choose(e.target.value);fail('')}}>
              <option value="">Choose an answer</option><option value="proof">Proof of identity</option>
              <option value="pressure">Pressure to act</option>
            </Choice>
          </label>
          <button className="outline" onClick={()=>fail(answer==='pressure'?act({kind:'lesson',answer},'Learning check saved'):'Look for the deadline that stops you checking.')}>Check and save achievement</button>
          {issue && <p role="status">{issue}</p>}
        </>}
      </div>
    </>}
  </>
}
