import { useEffect, useState } from 'react'

const supported = import.meta.env.PROD && 'serviceWorker' in navigator
const registration = supported
  ? navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>null)
  : null

export function Offline(){
  const [ready,setReady]=useState(false)
  const [update,setUpdate]=useState(false)
  const [failed,setFailed]=useState(false)
  const [online,setOnline]=useState(navigator.onLine)
  useEffect(()=>{
    const abort=new AbortController()
    const {signal}=abort
    let current:ServiceWorkerRegistration|null=null
    function check(){
      setReady(Boolean(navigator.serviceWorker.controller))
      setUpdate(Boolean(current?.waiting && current.active))
    }
    function connection(){
      setOnline(navigator.onLine)
      if(navigator.onLine)void current?.update().catch(()=>setFailed(true))
    }
    if(!registration)return
    window.addEventListener('online',connection,{signal})
    window.addEventListener('offline',connection,{signal})
    navigator.serviceWorker.addEventListener('controllerchange',check,{signal})
    void registration.then(result=>{
      if(signal.aborted)return
      if(!result){setFailed(true);return}
      current=result
      const watch=()=>{
        const worker=result.installing
        worker?.addEventListener('statechange',()=>{
          if(worker.state==='redundant')setFailed(true)
          check()
        },{signal})
        check()
      }
      result.addEventListener('updatefound',watch,{signal})
      watch()
    })
    return ()=>abort.abort()
  },[])
  return <details className="story offline"><summary>Install MoneyWise</summary>
    <p role="status">{online?'Online':'Offline'} · {ready?'Ready to use offline':!supported?'Use a supported browser on a secure production build':failed?'Connect and reload to retry setup':'Preparing offline access…'}</p>
    {update && <p>Update ready. Finish saving, then close every MoneyWise tab and app window. Reopen to use the new version.</p>}
    {failed && ready && <p>Update unavailable. The current version remains available.</p>}
    <p>Wait for “Ready to use offline” before disconnecting. Use the browser menu → Install app or Add to Home Screen where available. On supported iPhones use Share → Add to Home Screen.</p>
    <p>Keep a JSON backup. Browser storage can be cleared or evicted. Installed copies may have separate records. External reading links need a connection.</p>
  </details>
}
