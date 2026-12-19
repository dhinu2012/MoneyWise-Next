import {test,expect} from '@playwright/test'
import {start,link,field,button,raw,shot} from './journey'
test.use({timezoneId:'Asia/Kolkata',actionTimeout:6000})

for(const width of [320,375,390,768,1024,1440])test('advanced screens and keyboard at '+width,async({page:p})=>{
  const issues:string[]=[]
  p.on('pageerror',e=>issues.push(e.message))
  await p.emulateMedia({reducedMotion:width<=375?'reduce':'no-preference',colorScheme:'light'})
  await start(p,width)
  if(width===390||width===768)await button(p,'Switch to dark appearance').click()
  const check=async(name:string)=>{
    const errors=await p.locator('main').evaluate(n=>{
      const controls=Array.from(n.querySelectorAll<HTMLElement>('button,a,summary,select,input,textarea,[role=img],[role=progressbar],progress'))
      return controls.filter(c=>{
        const box=c.getBoundingClientRect()
        return box.width>0 && (box.x< -1 || box.right>innerWidth+1 ||
          !(c.getAttribute('aria-label') || c.getAttribute('aria-labelledby') ||
          (c.matches('select,input,textarea')?(c as HTMLInputElement).labels?.length:c.textContent?.trim())))
      }).map(c=>c.outerHTML.slice(0,130))
    })
    expect(errors,name).toEqual([])
    expect(await p.evaluate(()=>document.documentElement.scrollWidth),name).toBeLessThanOrEqual(width)
    expect(await p.locator('main').innerText()).not.toMatch(/NaN|Infinity|undefined/)
  }
  const open=async(title:string)=>{
    const summary=p.getByRole('link',{name:title,exact:true}).or(p.getByRole('button',{name:title,exact:true})).or(p.locator('summary').filter({hasText:title}))
    await summary.focus()
    await expect(summary).toBeFocused()
    await summary.press('Enter')
  }
  const capture=(width===390||width===1440)
  await link(p,'History').click()
  await open('Wallets')
  await expect(field(p,'Transfer amount (₹)')).toBeVisible()
  await check('wallet')
  await link(p,'Plan').click()
  await p.getByRole('link',{name:/My goals/}).press('Enter')
  await button(p,'Add another goal').click()
  await field(p,'Goal name (optional)').fill('School trip')
  await field(p,'Target amount (₹)').fill('500')
  await field(p,'Deadline').fill('2027-01-31')
  await button(p,'Create goal').click()
  await expect(button(p,'Make primary')).toBeVisible()
  await check('priority')
  await link(p,'Plan').click()
  await open('I owe / Owed to me')
  await open('Borrowed money')
  await field(p,'Fictional label').fill('Team A')
  await field(p,'Amount borrowed (₹)').fill('100')
  await field(p,'Due date (optional)').fill('2026-12-16')
  await button(p,'Save borrowing').click()
  await button(p,'Confirm').click()
  await open('Pay back')
  await open('Edit record')
  await link(p,'Plan').click()
  await open('Regular payments & income')
  await open('New schedule')
  await p.getByRole('combobox',{name:'Schedule category'}).selectOption('expense-0')
  await field(p,'Scheduled amount (₹)').fill('25')
  await p.getByRole('combobox',{name:'Frequency'}).selectOption('weekly')
  await button(p,'Create schedule').click()
  await open('Edit schedule')
  await check('schedules and debt')
  const before=await raw(p)
  await link(p,'Plan').click()
  await link(p,'Money ahead').click()
  await button(p,'Change assumptions').click()
  await field(p,'Extra allowance (₹)').fill('500')
  await field(p,'Expected on').fill('2026-12-19')
  await button(p,'Apply').click()
  await expect(p.locator('.projection strong')).toHaveText('₹1,275')
  await check('forecast')
  if(capture){
    await expect(p.locator('dialog')).toHaveCount(0)
    await shot(p,'m7-forecast')
  }
  await open('Daily path & goals')
  await check('cash path')
  await p.keyboard.press('Escape')
  await link(p,'Review').click()
  await link(p,'My progress').click()
  await open('Review and learn')
  await check('learning')
  if(capture)await shot(p,'m7-insights')
  await link(p,'Plan').click()
  await link(p,'Grow').click()
  await open('Practice investing')
  await expect(p.locator('.practice')).toBeVisible()
  await expect(p.locator('.practice')).toContainText('both assets can decline')
  await check('portfolio')
  if(capture && process.env.MW_SHOTS==='m7' && p.context().browser()?.browserType().name()==='chromium'){
    const viewport=p.viewportSize()!
    await p.setViewportSize({width,height:await p.evaluate(()=>document.documentElement.scrollHeight)})
    await p.evaluate(()=>window.scrollTo(0,0))
    await p.locator('.practice').screenshot({path:'docs/qa/m7-portfolio-'+width+'.png',animations:'disabled'})
    await p.setViewportSize(viewport)
  }
  await p.keyboard.press('Escape')
  await link(p,'Settings').click()
  await open('Install MoneyWise')
  await expect(p.locator('.offline [role=status]')).toContainText('Ready to use offline')
  await check('install')
  expect(await raw(p)).toBe(before)
  expect(await raw(p,'normal')).toBeNull()
  expect(issues).toEqual([])
})

test('a loan alone cannot fund a flexible purchase',async({page:p})=>{
  await start(p,375,false)
  await link(p,'Plan').click()
  await p.getByText('I owe / Owed to me').click()
  await p.getByText('Borrowed money').click()
  await field(p,'Fictional label').fill('Team')
  await field(p,'Amount borrowed (₹)').fill('100')
  await button(p,'Save borrowing').click()
  await button(p,'Confirm').click()
  await link(p,'Plan').click()
  await expect(p.locator('.available')).toContainText('₹0 available')
  await p.goto('/#/buy')
  await p.getByRole('textbox',{name:'What is the price?'}).fill('25')
  await expect(p.locator('.verdict')).toContainText('₹25 short for repayments')
  await expect(p.locator('.verdict')).not.toContainText('You can cover this')
  expect(JSON.parse((await raw(p,'normal'))!).transactions).toHaveLength(0)
})

for(const motion of ['reduce','no-preference'] as const)test('post-save render sample '+motion,async({page:p,browserName})=>{
  await p.emulateMedia({reducedMotion:motion})
  await p.goto('/')
  await button(p,'Start tracking').click()
  await field(p,'Amount (₹)').fill('100')
  await button(p,'Pocket money').click()
  const sample=await button(p,'Save ₹100').evaluate(async node=>{
    const frame=()=>new Promise<number>(resolve=>requestAnimationFrame(()=>resolve(performance.now())))
    await frame()
    const start=performance.now()
    if(!(node instanceof HTMLButtonElement))throw Error('Expected save button')
    node.click()
    let current=await frame()
    const first=current-start
    const feedback=document.querySelector('.toast')?.textContent
    let maxGap=0,frames=0
    while(current-start<800){
      const next=await frame()
      maxGap=Math.max(maxGap,next-current)
      current=next
      frames++
    }
    return {first,feedback,maxGap,frames}
  })
  expect(sample.feedback).toContain('+10 HP')
  await expect(p.locator('.toast .seal')).toHaveCount(motion==='reduce'?0:1)
  console.log('render sample',browserName,motion,JSON.stringify(sample))
})
