import { useState } from 'react'
import type { Action } from './useTracker'

export function Welcome({act,begin}: {act:Action,begin:()=>void}){
  const [error,set]=useState('')
  function finish(start:boolean) {
    const issue=act({kind:'onboard'},'Ready to track')
    set(issue)
    if(!issue && start)begin()
  }
  return <section className="welcome">
    <div><h2>Where does your pocket money go?</h2>
      <p>Use fictional amounts or try the demo.</p></div>
    <div className="actions"><button className="primary" onClick={()=>finish(true)}>Start tracking</button>
      <button className="text-button" onClick={()=>finish(false)}>Skip</button></div>
    {error && <p role="alert">{error}</p>}
  </section>
}
