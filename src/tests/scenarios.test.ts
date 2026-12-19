import { expect, it } from 'vitest'
import { scenario, simulated, alternatives } from '../application/scenarios'
it('checks the graph endpoint, fixed signs and bounds independently',()=>{
  expect(simulated(scenario('500','120','8',true)!.points[119]!.value)).toBe('₹91,473.02')
  expect(scenario('500','120','0',true)!.final.value).toBe(6000000)
  expect(scenario('500','10','-5',false)!.final.gain).toBeLessThan(0)
  expect(alternatives(50000).map(p=>Math.round(p.result.value))).toEqual([29937,50000,107946])
  for(const input of ['-51','31','','1e2']) expect(scenario('500','12',input,true)).toBeNull()
})

import { comparison, prices, risk } from '../application/scenarios'
it('compares identical end months, losses, inflation and no growth',()=>{
  const compare=(n:string)=>comparison('2027-01','2032-01','2041-12','500',n)!
  expect(compare('8').map(p=>Math.round(p.value))).toEqual([17301911,9147302])
  expect(compare('0').map(p=>p.value)).toEqual([9000000,6000000])
  expect(compare('-10').every(p=>p.gain<0)).toBe(true)
  expect(comparison('2028-01','2026-01','2027-01','500','0')).toBeNull()
  expect(simulated(prices('1000','5','10')!.futurePrice)).toBe('₹1,628.89')
  expect(simulated(prices('1000','5','10')!.purchasingPower)).toBe('₹613.91')
  expect(prices('1000','0','30')?.futurePrice).toBe(100000)
  expect(prices('0','21','1')).toBeNull()
  expect(risk('100')!.map(r=>Math.round(r.value))).toEqual([8000,10000,11000])
})
import { mix } from '../application/scenarios'
it('conserves allocation weights and reflects a joint loss',()=>{
  expect(mix(50,false).result).toBe(-5)
  expect(mix(50,true).result).toBe(-15)
  for(let i=0;i<=100;i++)expect(mix(i,true).other+i).toBe(100)
})
