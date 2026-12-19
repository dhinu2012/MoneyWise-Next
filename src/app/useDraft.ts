import { createContext, useContext, useState } from 'react'

// Only presentation inputs. The owner replaces this map on workspace changes.
// No drafts enter history.state, the URL, browser storage or backups.
export const Drafts=createContext<Map<string,unknown>|null>(null)
export function useDraft<T>(key:string,initial:T){
  const drafts=useContext(Drafts)
  const [value,set]=useState<T>(()=>drafts?.has(key)?drafts.get(key) as T:initial)
  function update(next:T){
    drafts?.set(key,next)
    set(next)
  }
  return [value,update] as const
}
