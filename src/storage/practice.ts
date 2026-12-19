import type { Mode } from './repository'
import {sandboxSchema} from '../domain/model'
import {initialPractice,type Practice} from '../domain/practice'
const key=(mode:Mode)=>'moneywise:practice:'+mode+':v1'
export function loadPractice(mode:Mode){
  try{
    const raw=localStorage.getItem(key(mode))
    return {value:raw===null?initialPractice:sandboxSchema.parse(JSON.parse(raw)),issue:''}
  }catch{return {value:initialPractice,issue:'Practice data unavailable. Reset to replace it.'}}
}
export function storePractice(mode:Mode,value:Practice){
  localStorage.setItem(key(mode),JSON.stringify(sandboxSchema.parse(value)))
}
