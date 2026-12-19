import { expect,test } from '@playwright/test'
import { start, button, field, raw, shot } from './journey'
import { routeTitles } from '../src/app/routes'

test.use({timezoneId:'Asia/Kolkata',actionTimeout:5000})
for(const width of [320,375,390,768,1024,1440])test('populated route and privacy audit '+width,async({page:p})=>{
  const errors:string[]=[]
  p.on('request',r=>{
    if(!r.url().startsWith('http://127.0.0.1:4173/') || r.method()!=='GET')errors.push(r.method()+' '+r.url())
  })
  p.on('pageerror',e=>errors.push(e.message))
  await start(p,width)
  const before=await raw(p)
  const capture=width===390 || width===1440
  for(const [route,title] of Object.entries(routeTitles)){
    await p.goto('/#/'+route)
    await expect(p.locator('main h1')).toHaveText(title)
    if(route==='grow'){
      await expect(p.getByRole('img',{name:/Simulated value/})).toBeVisible()
      await expect(p.locator('.horizon')).toContainText('10 years')
      await expect(p.getByRole('slider',{name:'Time'})).toHaveAttribute('aria-valuetext','10 years')
    }
    if(route==='buy'){
      for(const price of ['1000','250','600','250'])await p.getByLabel('What is the price?').fill(price)
      await expect(p.getByRole('progressbar',{name:'Goal after purchase'})).toHaveAttribute('aria-valuenow','20')
      await expect(p.locator('.verdict')).toContainText('₹100 left')
    }
    if(route==='settings'){await p.getByText('Restore records').click(); await expect(field(p,'Preview backup')).toBeVisible()}
    if(route==='activity'){await button(p,'Calendar').click();await expect(p.locator('.month')).toBeVisible();await p.keyboard.press('Escape')}
    if(route==='home'||route==='insights')await expect(p.getByRole('img',{name:/Expenses by category/})).toBeVisible()
    if(capture)await shot(p,'m6-'+route)
    if(route==='grow'||route==='settings'||route==='buy')await p.locator('main details').evaluateAll(items=>items.forEach(n=>n.setAttribute('open','')))
    const unlabeled=await p.locator('input,select,textarea,button,a').evaluateAll(nodes=>nodes.filter(n=>
      !(n.textContent?.trim() || n.getAttribute('aria-label') || n.getAttribute('aria-labelledby') ||
      ('labels' in n && (n as HTMLInputElement).labels?.length))).map(n=>n.outerHTML.slice(0,100)))
    expect(unlabeled,route).toEqual([])
    expect(await p.evaluate(()=>document.documentElement.scrollWidth),route).toBeLessThanOrEqual(width)
    expect(await p.locator('body').innerText()).not.toMatch(/NaN|Infinity|undefined/)
  }
  await button(p,'Quick Add').click()
  await expect(p.getByRole('dialog',{name:'Quick Add'})).toBeVisible()
  await expect(field(p,'Amount (₹)')).toBeFocused()
  await p.keyboard.press('Tab')
  await expect(p.locator('dialog :focus')).toHaveCount(1)
  expect(await p.locator('dialog :focus').evaluate(n=>getComputedStyle(n).outlineStyle)).not.toBe('none')
  if(capture && process.env.MW_SHOTS==='m6' && p.context().browser()?.browserType().name()==='chromium'){
    await p.waitForTimeout(300)
    await p.screenshot({path:'docs/qa/m6-entry-'+width+'.png'})
  }
  await p.keyboard.press('Escape')
  await expect(p.getByRole('dialog')).toHaveCount(0)
  expect(await raw(p)).toBe(before)
  expect(await raw(p,'normal')).toBeNull()
  expect(errors).toEqual([])
})
test('twofold CSS zoom and long category text reflow',async({page:p})=>{
  await start(p,1440)
  await p.goto('/#/settings')
  await p.getByText('Custom categories').click()
  const category='X'.repeat(40)
  await field(p,'Category name').fill(category)
  await button(p,'Create category').click()
  await button(p,'Quick Add').click()
  await field(p,'Amount (₹)').fill('12.75')
  await button(p,category).click()
  await button(p,'Save ₹12.75').click()
  await expect(p.locator('.toast')).toContainText('spent — saved')
  await p.addStyleTag({content:'html { zoom: 2 }'})
  for(const route of ['home','insights','plan','activity','buy','grow']){
    await p.goto('/#/'+route)
    if(route==='buy')await p.getByLabel('What is the price?').fill('600')
    if(route==='grow')await expect(p.locator('.curve')).toBeVisible()
    if(route==='activity')await expect(p.locator('.entries').first()).toContainText(category)
    expect(await p.evaluate(()=>getComputedStyle(document.documentElement).zoom)).toBe('2')
    expect(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route).toBeTruthy()
  }
})

test('each milestone appears once and a funded goal stays funded when skipping a purchase',async({page:p})=>{
  await start(p,390)
  await button(p,'Quick Add').click()
  await button(p,'Received').click()
  await field(p,'Amount (₹)').fill('1500')
  await button(p,'Pocket money').click()
  await button(p,'Save ₹1,500').click()
  await expect(p.locator('.toast')).toContainText('₹1,500 received')
  await p.getByRole('link',{name:'Plan',exact:true}).click()
  const original=JSON.parse((await raw(p))!)
  async function allocate(name:string,amount:string){
    await button(p,name).click()
    await field(p,'Amount (₹)').fill(amount)
    await p.locator('dialog').getByRole('button',{name}).click()
    if(name==='Use savings'){
      await expect(p.locator('dialog')).toContainText('Release ₹500')
      expect(JSON.parse((await raw(p))!).goal.reservedPaise).toBe(200000)
      await button(p,'Confirm release').click()
    }
    await expect(p.locator('dialog')).toHaveCount(0)
  }
  for(const mark of [25,50,75,100]){
    await allocate('Add to savings',mark===25?'100':'500')
    await expect(p.locator('.toast')).toContainText('Goal milestone · '+mark+'%')
    await expect(p.locator('.toast .ray')).toHaveCount(4+mark/12.5)
    await expect(p.getByRole('progressbar',{name:'Savings progress'})).toHaveAttribute('aria-valuenow',String(mark))
  }
  await allocate('Use savings','500')
  await allocate('Add to savings','500')
  await expect(p.locator('.toast .seal')).toHaveCount(0)
  const after=JSON.parse((await raw(p))!)
  expect(after.transactions).toEqual(original.transactions)
  expect(after.goal.milestonesEarned).toEqual([25,50,75,100])
  expect(after.achievementEvents.filter((e:{kind:string})=>e.kind==='milestone')).toHaveLength(4)
  await p.getByRole('link',{name:'Before you buy'}).click()
  await p.getByLabel('What is the price?').fill('1000')
  await expect(p.locator('.verdict')).toContainText('use ₹600')
  await expect(p.locator('.alternative')).toContainText('Your goal would stay funded')
  expect(JSON.parse((await raw(p))!)).toEqual(after)
})

test('contextual learning is optional and current versus prior spending is live',async({page:p})=>{
  await start(p,375)
  const initial=await raw(p)
  for(const [route,label,detail] of [
    ['progress','Review and learn','Income is money received'],
    ['progress','Review and learn','80%'],
    ['progress','Review and learn','Upcoming costs reduce'],
    ['buy','Reflect on this choice','keep it for another goal'],
  ] as const){
    await p.goto('/#/'+route)
    if(route==='buy')await p.locator('.price input').first().fill('50')
    const summary=p.getByText(label,{exact:true})
    const section=summary.locator('..')
    await summary.click()
    await expect(section).toHaveAttribute('open','')
    await expect(section).toContainText(detail)
    await summary.click()
    await expect(section).not.toHaveAttribute('open')
  }
  expect(await raw(p)).toBe(initial)
  await button(p,'Quick Add').click()
  await field(p,'Amount (₹)').fill('400')
  await button(p,'Travel').click()
  await p.locator('dialog details summary').click()
  await field(p,'Date').fill('2026-12-06')
  await button(p,'Save ₹400').click()
  await p.getByRole('link',{name:'Review'}).click()
  await expect(p.locator('.weekly')).toContainText('₹200 more (50.0%)')
  await p.clock.fastForward(86400000)
  await expect(p.locator('.weekly')).toContainText('₹0 received · ₹600 spent')
  await expect(p.locator('.weekly')).toContainText('₹200 more (50.0%)')
})
