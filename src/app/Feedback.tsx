import { useRef } from 'react'
import { gsap,useGSAP } from './timeline'
import type { Notice } from './useTracker'

export default function Feedback({ notice }: {notice:Notice}){
  const scope=useRef<SVGSVGElement>(null)
  const {effect,mark,levelUp}=notice
  const badge=notice.badge || notice.gain>0
  const income=effect==='income'
  const transfer=effect==='transfer'||effect==='shift'
  const reserve=effect==='reserve'||transfer
  useGSAP(()=>{
    const line=gsap.timeline({defaults:{ease:'power2.out'}})
    if(income || reserve){
      line.fromTo('.token',{x:income?-7:-23,y:income?-15:7,scale:.65,opacity:0,rotation:-35,transformOrigin:'center'},
        {x:0,y:0,scale:1,rotation:0,opacity:1,duration:.19})
        .to('.token',{x:income?0:11,y:income?13:4,scale:.5,opacity:0,duration:.19,ease:'power2.in'})
        .fromTo('.pulse',{opacity:.6,scale:.4,transformOrigin:'center'},{opacity:0,scale:1.15,duration:.28},.29)
        .fromTo('.destination',{y:0},{y:2,duration:.09,yoyo:true,repeat:1},.34)
    } else {
      line.from('.tick',{strokeDashoffset:1,duration:.18},0)
    }
    if(effect==='expense')line.from('.tick',{opacity:.3,duration:.14},0)
    if(levelUp)line.from('.ascent',{y:13,opacity:0,stagger:.09,duration:.3},.28)
    if(mark || badge) {
      const at=mark ? .23 : .08
      line.from('.seal',{scale:.25,rotation:-24,opacity:0,transformOrigin:'center',duration:.38,ease:'back.out(1.6)'},at)
      if(effect!=='expense')line.fromTo('.ray',{scale:0,opacity:1,transformOrigin:'center'},
        {opacity:0,scale:1.3,stagger:.012,duration:mark?.46:.34},at+.05)
    }
  },{scope,dependencies:[notice.id],revertOnUpdate:true})
  const count=mark ? 4+mark/12.5 : 6
  return <svg ref={scope} width={badge||mark?100:58} height="54" viewBox={'0 0 '+(badge||mark?112:62)+' 60'} aria-hidden
    fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    {(income || reserve) ? <>
      <circle className="pulse" cx={reserve?42:30} cy="33" r="23" stroke="var(--mw-accent)" opacity="0"/>
      <g className="destination">
        {income ? <>
          <path d="M11 29V22Q11 18 16 17L43 12V29" />
          <rect x="10" y="25" width="41" height="25" rx="6"/>
          <path d="M51 33H42a5 5 0 000 10H51Z"/><circle cx="43" cy="38" r="1"/>
        </> : <>
          <path d="M4 36h13m-6-6 6 6-6 6"/>
          {transfer?<path d="M28 21h28v26H28zM56 30H45v8h11"/>:<>
            <circle cx="42" cy="34" r="16"/><circle cx="42" cy="34" r="10"/>
            <circle cx="42" cy="34" r="4" fill="currentColor"/>
          </>}
        </>}
      </g>
      <g className="token" opacity="0"><circle cx="30" cy="20" r="13" fill="var(--mw-accent)" stroke="var(--mw-hero)"/>
        <path d="M25 13h10m-10 4h10m-8-4q9 7-1 8l7 6" stroke="var(--mw-hero)" strokeWidth="1.8"/></g>
    </> : <><circle cx="28" cy="30" r="17"/><path className="tick" pathLength="1" strokeDasharray="1 1" d="M20 30l6 6 11-12"/></>}
    {(mark || badge) && <g transform="translate(81 30)">
      {effect!=='expense' && Array.from({length:count},(_,i)=><g key={i} transform={'rotate('+i*360/count+')'}>
        <path className="ray" opacity="0" d="M0-20V-26" stroke="var(--mw-accent-stroke)"/></g>)}
      <g className="seal" stroke="var(--mw-hero)" fill="var(--mw-accent)">
        <path d="M-10 7l-5 17 14-5 12 5 1-16"/>
        <path d="M0-19l15 7 3 15q-4 10-18 15Q-14 13-18 3l3-15Z"/>
        {levelUp?<g><path className="ascent" d="M-7 7L0 1L7 7"/><path className="ascent" d="M-7-2L0-8L7-2"/></g>:mark===100?<path d="M0-10l3 7 8 1-6 5 2 7-7-4-7 4 2-7-6-5 8-1Z" fill="var(--mw-hero)"/>:
          mark?<circle r="10" strokeDasharray={mark+' 100'} pathLength="100" transform="rotate(-90)" strokeWidth="5"/>:
          <path d="M-8 0l6 6L8-6"/>}
      </g>
    </g>}
  </svg>
}
