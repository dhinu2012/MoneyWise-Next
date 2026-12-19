import {useEffect,useRef} from 'react'
import {useReducedMotion} from 'motion/react'
import {GoalEmblem} from './GoalEmblem'
import {useGSAP,gsap} from './timeline'
import type {Notice} from './useTracker'

export default function Celebration({notice,dismiss}:{notice:Notice,dismiss:()=>void}){
  const root=useRef<HTMLDivElement>(null)
  const reduced=useReducedMotion()
  const won=notice.win
  useEffect(()=>{
    function escape(e:KeyboardEvent){if(e.key==='Escape'&&!document.querySelector('dialog[open]'))dismiss()}
    window.addEventListener('keydown',escape)
    return ()=>window.removeEventListener('keydown',escape)
  },[dismiss])
  useGSAP(()=>{
    if(reduced)return
    const rise=gsap.timeline({defaults:{ease:'power2.out'}})
    rise.from('.prize',{y:()=>Math.min(innerHeight*.42,330),scale:.45,opacity:0,duration:.48,ease:'back.out(1.32)'})
      .fromTo('.halo',{opacity:.85,scale:.65},{opacity:0,scale:1.5,duration:.42},.32)
      .fromTo('.spark',{opacity:1,scale:.45,transformOrigin:'center'},{opacity:0,scale:1.2,duration:.42},.36)
      .from('.win-copy',{y:10,opacity:0,duration:.2},.43)
  },{scope:root,dependencies:[reduced,notice.id],revertOnUpdate:true})
  return <div ref={root} className="celebration" data-motion={reduced?'static':'rise'}>
    <div className="prize">
      <svg viewBox="-80 -80 160 160" className="halo-art" fill="none" aria-hidden="true">
        <circle className="halo" r="46" stroke="var(--mw-chart-1)" strokeWidth="2" opacity="0"/>
        <g className="spark" stroke="var(--mw-chart-2)" strokeLinecap="round" strokeWidth="4" opacity="0">
          {Array.from({length:12},(_,i)=><path key={i} d={i%2?'M0-51v-5':'M0-49v-13'} transform={'rotate('+30*i+')'}/>)}
        </g>
      </svg>
      <GoalEmblem title={won?.title} progress={100}/>
    </div>
    <div className="win-copy">
      <strong>{won?(notice.effect==='complete'?'Goal completed':'You did it!'):'Level '+notice.levelUp}</strong>
      <p>{won?won.amount+' saved for '+won.title+'.': 'Your learning and habits earned a new level.'}</p>
      {won&&notice.effect==='complete'&&<small>Your money stays protected.</small>}
      {won&&notice.levelUp>0&&<small>Level {notice.levelUp} reached</small>}
      <button className="primary" onClick={dismiss}>Continue</button>
    </div>
  </div>
}
