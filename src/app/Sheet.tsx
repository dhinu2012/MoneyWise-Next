import {useId,useLayoutEffect,useRef,type ReactNode} from 'react'
import {m,useReducedMotion} from 'motion/react'
import {X} from 'lucide-react'
import {walletNames as names} from '../domain/accounts'

export const walletNames={...names,general:'No wallet'}

export function Sheet({title,close,children}:{title:string,close:()=>void,children:ReactNode}){
  const id=useId(), ref=useRef<HTMLDialogElement>(null), reduce=useReducedMotion()
  useLayoutEffect(()=>{
    const d=ref.current!, v=window.visualViewport
    function resize(){
      d.style.setProperty('--available',(v?.height??innerHeight)+'px')
      d.style.setProperty('--offset',(v?.offsetTop??0)+'px')
    }
    resize()
    d.showModal()
    v?.addEventListener('resize',resize)
    v?.addEventListener('scroll',resize)
    return ()=>{d.close();v?.removeEventListener('resize',resize);v?.removeEventListener('scroll',resize)}
  },[])
  return <dialog ref={ref} aria-labelledby={id} onCancel={e=>{e.preventDefault();e.stopPropagation();close()}}
    onClick={e=>{if(e.target===ref.current)close()}}>
    <m.div className="sheet" initial={reduce?false:{y:14}} animate={{y:0}} transition={{duration:reduce?0:.16}}>
      <div className="sheet-grabber" aria-hidden="true" />
      <div className="line sheet-title"><h2 id={id}>{title}</h2><button className="icon-button" aria-label="Close" onClick={close}><X/></button></div>
      <div className="decision">{children}</div>
    </m.div>
  </dialog>
}

export function Confirmation({lines,close,submit,error}:{lines:string[],close:()=>void,submit:()=>void,error?:string}){
  return <Sheet title="Review changes" close={close}>
    {lines.map((line,i)=><p key={i}>{line}</p>)}
    {error&&<p role="alert">{error}</p>}
    <div className="actions"><button className="outline" onClick={close}>Cancel</button>
      <button className="primary" onClick={submit}>Confirm</button></div>
  </Sheet>
}
