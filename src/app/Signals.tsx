import type {Workspace} from '../domain/model'
import {review} from '../application/review'
type Props={workspace:Workspace,today:string}
export function Signals({workspace,today,compact=false}:Props & {compact?:boolean}){
  const messages=review(workspace,today).messages
  if(!messages.length)return compact?null:<p>No observations yet.</p>
  if(compact)return <div className="attention signals"><strong>{messages[0]!.title}</strong><a href="#/observations">All observations ({messages.length}) →</a></div>
  return <section className="signals">
    <h2>Worth a look</h2>
    {messages.map(item=><div className="item" key={item.title}>
      <strong>{item.title}</strong><p className="muted">{item.detail}</p></div>)}
    <a className="text-button" href="#/limits">Spending limits</a>
  </section>
}
