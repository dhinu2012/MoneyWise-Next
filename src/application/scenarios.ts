import { lumpGrowth, monthlyGrowth } from '../domain/growth'
import { parseMoney, formatMoney } from '../domain/money'

export function rate(text: string) {
  return /^-?\d+(\.\d{1,4})?$/.test(text) ? Number(text)/100 : NaN
}
export function whole(text: string) { return /^\d+$/.test(text) ? Number(text) : NaN }
export function simulated(paise: number) {
  return formatMoney(Math.round(paise)).replace(/\.\d$/, part => part + '0')
}
export function scenario(value: string, period: string, annual: string, monthly: boolean) {
  try {
    const cash = parseMoney(value,true)
    const length = whole(period)
    const project = (step: number) => monthly ? monthlyGrowth(cash,rate(annual),step) : lumpGrowth(cash,rate(annual),step)
    const final = project(length)
    const points = Array.from({length},(_,i)=>project(i+1))
    const peak = Math.max(cash,1,...points.flatMap(p=>[p.value,p.contributions]))
    const line = (key: 'value' | 'contributions') => [[0,monthly ? 0 : cash], ...points.map((p,i)=>[i+1,p[key]])]
      .map(([step,v]) => (step!/length*600)+','+(176-v!/peak*164)).join(' ')
    return {final,points,valueLine:line('value'),paidLine:line('contributions')}
  } catch { return null }
}
export function alternatives(cash: number) {
  return [-5,0,8].map(percent => ({percent, result:lumpGrowth(cash,percent/100,10)}))
}

import { inflation, riskScenarios } from '../domain/growth'
import { validDate } from '../domain/dates'

export function comparison(start:string, later:string, end:string, cash:string, annual:string) {
  function index(month:string){
    if(!validDate(month+'-01'))throw new RangeError()
    return Number(month.slice(0,4))*12+Number(month.slice(5))
  }
  try {
    const result=[start,later].map(date=>{
      const months=index(end)-index(date)+1
      return {months,...monthlyGrowth(parseMoney(cash,true),rate(annual),months)}
    })
    return result
  } catch { return null }
}

export function prices(cash:string,annual:string,years:string) {
  try { return inflation(parseMoney(cash,true),rate(annual),whole(years)) } catch { return null }
}
export function risk(cash:string) {
  try { return riskScenarios(parseMoney(cash,true),[-.2,0,.1]) } catch { return null }
}

import { diversify } from '../domain/growth'

export function mix(weight:number,bothDown:boolean) {
  const other=100-weight
  const second=bothDown?-.1:.1
  const result=diversify(weight,other,-.2,second)
  return {other,second:second*100,result:Number((100*result).toFixed(2))}
}
