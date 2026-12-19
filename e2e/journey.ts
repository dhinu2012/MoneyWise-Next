import { expect } from '@playwright/test'
import type { Page } from '@playwright/test'
export const button=(p:Page,name:string)=>p.getByRole('button',{name,exact:true})
export const link=(p:Page,name:string)=>p.getByRole('link',{name,exact:true})
export const field=(p:Page,name:string)=>p.getByLabel(name,{exact:true})
export const raw=(p:Page,mode='demo')=>p.evaluate(m=>localStorage.getItem('moneywise:workspace:'+m+':v1'),mode)
export async function start(p:Page,width=390,demo=true) {
  await p.setViewportSize({width,height:width<768?844:1000})
  await p.clock.install({time:new Date('2026-12-13T06:30:00Z')})
  await p.goto('/')
  if(demo) {
    await button(p,'Explore demo').click()
    await expect(p.locator('.demo-bar')).toBeVisible()
  }
}
export async function expense(p:Page,value:string,category='Travel'){
  await button(p,'Quick Add').click()
  await field(p,'Amount (₹)').fill(value)
  await button(p,category).click()
  await p.locator('dialog').getByRole('button',{name:'Save'}).click()
  await expect(p.locator('dialog')).toHaveCount(0)
}
export async function shot(p:Page,name:string){
  expect(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy()
  if(!process.env.MW_SHOTS || !name.startsWith(process.env.MW_SHOTS) || p.context().browser()?.browserType().name()!=='chromium')return
  await p.locator(".toast").waitFor({state:"hidden",timeout:9500})
  const size=p.viewportSize()!
  await p.evaluate(()=>scrollTo(0,0))
  await p.setViewportSize({...size,height:await p.evaluate(()=>document.documentElement.scrollHeight)})
  await p.mouse.move(0,0)
  await p.waitForTimeout(650)
  await p.screenshot({path:'docs/qa/'+name+'-'+size.width+'.png',fullPage:true})
  await p.setViewportSize(size)
}
