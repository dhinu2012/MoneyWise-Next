import {useRef,useState,type ComponentProps} from 'react'
import {createPortal} from 'react-dom'
import {Check} from 'lucide-react'
import {Sheet} from './Sheet'

// Keep the native form value, arrow keys, type-ahead and platform assistive controls.
export function Choice(props:ComponentProps<'select'>){
  const ref=useRef<HTMLSelectElement>(null)
  const start=useRef(0)
  const [menu,setMenu]=useState<{title:string,options:HTMLOptionElement[]}|null>(null)
  const [query,filter]=useState('')
  function open(el:HTMLSelectElement){
    if(el.disabled)return
    el.focus({preventScroll:true})
    filter('')
    setMenu({title:el.labels?.[0]?.firstChild?.textContent?.trim()||'Choose',options:Array.from(el.options)})
  }
  return <>
    <select {...props} ref={ref} aria-haspopup="dialog"
      onMouseDown={e=>{if(e.button===0){e.preventDefault();open(e.currentTarget)}}}
      onTouchStart={e=>{start.current=e.touches[0]?.clientY??0}}
      onTouchEnd={e=>{
        if(Math.abs((e.changedTouches[0]?.clientY??0)-start.current)<9){
          e.preventDefault()
          open(e.currentTarget)
        }
      }}
      onKeyDown={e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();open(e.currentTarget)}}}/>
    {menu&&createPortal(<Sheet title={menu.title} close={()=>setMenu(null)}>
      {menu.options.length>7&&<input type="search" aria-label="Find an option" placeholder="Search" value={query} onChange={e=>filter(e.target.value)}/>}
      <div className="pick-list">
        {menu.options.filter(o=>o.text.toLowerCase().includes(query.toLowerCase())).map(o=>
          <button className="line" type="button" disabled={o.disabled} key={o.index} aria-pressed={o.selected}
            onClick={e=>{
              e.stopPropagation()
              const el=ref.current
              if(el){el.value=o.value;el.dispatchEvent(new Event('change',{bubbles:true}))}
              setMenu(null)
            }}>{o.text}{o.selected&&<Check size={18}/>}</button>)}
        {!menu.options.some(o=>o.text.toLowerCase().includes(query.toLowerCase()))&&<p>No matches</p>}
      </div>
    </Sheet>,document.body)}
  </>
}
