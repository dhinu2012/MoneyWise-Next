/* global document,localStorage,NodeFilter,getComputedStyle,Range,scrollTo,innerHeight,innerWidth,console */
// Run from the project root after npm run build. Read-only production preview, isolated data.
import {chromium} from 'playwright'
import {preview} from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import {setTimeout as wait} from 'node:timers/promises'

const root='docs/qa/m71'
const out=(file)=>path.join(root,file)
const seed=fs.readFileSync('e2e/fictional-m71.json','utf8')
const server=await preview({preview:{host:'127.0.0.1',port:4185,strictPort:true}})
const url='http://127.0.0.1:4185/'
const browser=await chromium.launch()
const metrics=[]
const screens=['home','activity','plan','insights','settings','grow','forecast','what-if','quick-add','buy']
const advanced=['progress','goals','wallets','debts','regular','limits','wishlist','spending','feasibility','breakdown','observations']
for(const dir of ['after','motion'])fs.mkdirSync(out(dir),{recursive:true})

async function profile(width,theme,motion){
  const height=width===1440?900:844
  const c=await browser.newContext({viewport:{width,height},locale:'en-IN',timezoneId:'Asia/Kolkata',colorScheme:theme,
    reducedMotion:motion||'no-preference',...(motion?{recordVideo:{dir:out('motion'),size:{width,height}}}:{})})
  await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort())
  await c.addInitScript(({seed,theme})=>{
    localStorage.setItem('moneywise:workspace:normal:v1',seed)
    localStorage.setItem('moneywise:device:v1',JSON.stringify({theme}))
  },{seed,theme})
  const p=await c.newPage()
  p.setDefaultTimeout(6000)
  await p.clock.install({time:new Date('2026-12-13T06:30:00Z')})
  const click=n=>p.getByRole('button',{name:n,exact:true}).first().click()
  const escape=()=>p.keyboard.press('Escape')
  const go=async s=>{
    await p.goto(url+'#/'+s)
    await p.locator('main h1').waitFor()
    await p.mouse.move(0,0)
    await wait(380)
  }
  async function take(name,full=false){
    await wait(250)
    const file=out('after/'+name+'-'+width+'-'+theme+'-'+(full?'full':'view')+'.png')
    await p.screenshot({path:file,fullPage:full})
  }
  return {p,c,click,go,escape,take,width,height,theme}
}

// Same main/dialog scope, word geometry, financial regex and control rules as M7.
async function measure(p){
  return p.evaluate(()=>{
    const ui=document.querySelector('dialog[open]')||document.querySelector('main')
    const vis=e=>{
      if(!e.getClientRects().length||getComputedStyle(e).visibility==='hidden')return false
      let current=e
      while(current){
        const closed=current.closest('details:not([open])')
        if(!closed)return true
        if(!closed.querySelector(':scope > summary')?.contains(current))return false
        current=closed.parentElement
      }
      return true
    }
    const words=s=>(s.match(/[^\s]+/g)||[]).length
    const walker=document.createTreeWalker(ui,NodeFilter.SHOW_TEXT)
    let viewport=''
    while(walker.nextNode()){
      const n=walker.currentNode
      if(!vis(n.parentElement)||n.parentElement.closest('select,script,style,svg,.sr-only'))continue
      const matches=n.textContent.matchAll(/\S+/g)
      for(const m of matches){
        const r=new Range()
        r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length)
        const rect=r.getBoundingClientRect()
        if(rect.width && rect.height && rect.top>=0 && rect.bottom<=innerHeight && rect.left>=-1 && rect.right<=innerWidth+1)viewport+=' '+m[0]
      }
    }
    const count=s=>[...ui.querySelectorAll(s)].filter(vis).length
    return {visible_words:words(viewport),full_words:words(ui.innerText),headings:count('h1,h2,h3,h4'),paragraphs:count('p'),panels:count('section.panel,section.story,.balance-card,.projection,.verdict,.goal-impact,.alternative,.appearance-card,.signals'),financial_values:(ui.innerText.match(/₹\s*[\d,.]+|\d+(?:\.\d+)?%/g)||[]).length,buttons:count('button'),selectable_controls:count('select,input[type=radio],input[type=checkbox],input[type=date],input[type=range],[aria-pressed]'),expandable:count('summary,button[aria-expanded]'),inputs:count('input,textarea'),scroll_height:document.documentElement.scrollHeight,navigation_choices:[...document.querySelectorAll('nav a,header a,.quick-add')].filter(vis).length}
  })
}

async function capture(width,theme){
  const {p,c,click,go,take,escape,height}=await profile(width,theme)
  try{
    for(const screen of [...screens,...advanced]){
      await go(screen==='quick-add'?'home':screen)
      if(screen==='quick-add')await click('Quick Add')
      const name=screen+'-default'
      await take(name)
      const stats=await measure(p)
      metrics.push({screen,width,height,theme,...stats})
      if(screen==='quick-add'){await escape();continue}
      if(stats.scroll_height>height)await take(name,true)
      if(screen==='home'){await click('Where my money is');await take('money');await escape()}
      if(screen==='activity'){await click('Filters');await take('filters');await escape()}
      if(screen==='buy')for(const price of ['100','250','400','1000']){
        await p.locator('.price input').first().fill(price)
        await take('buy-price-'+price)
        if(price==='250')await take('buy-price-'+price,true)
      }
      if(screen==='debts'){
        await click('Pay back')
        await p.getByLabel('Repayment (₹)').fill('20')
        await click('Save repayment')
        await take('review-repayment')
        await escape()
      }
      if(screen==='grow'){
        await click('Loss -5%')
        await p.evaluate(()=>scrollTo(0,0))
        await take('growth-loss')
        await click('Practice investing')
        await take('sandbox')
        await escape()
      }
    }
  }finally{await c.close()}
}

async function record(motion){
  const {p,c,go,click}=await profile(390,'light',motion)
  const video=p.video()
  try{
    await go('home')
    await click('Quick Add')
    await click('Received')
    await p.getByLabel('Amount (₹)').fill('100')
    await click('Pocket money')
    await wait(300)
    await click('Save')
    await wait(1150)
    await p.getByRole('link',{name:'Plan',exact:true}).click()
    await click('Add to savings')
    await p.getByLabel('Amount (₹)').fill('100')
    await wait(300)
    await p.locator('dialog').getByRole('button',{name:'Add to savings'}).click()
    await wait(1450)
    await p.getByRole('link',{name:'Before you buy',exact:true}).click()
    for(const value of ['100','250','400','1000']){
      await p.locator('.price input').first().fill(value)
      await wait(650)
    }
    await go('grow')
    await click('Loss -5%')
    await p.evaluate(()=>scrollTo(0,0))
    await wait(800)
  }finally{await c.close()}
  await video.saveAs(out('motion/'+motion+'.webm'))
  await video.delete()
}
try{
  for(const width of [390,1440])for(const theme of ['light','dark']){
    console.log(width,theme)
    await capture(width,theme)
  }
  fs.writeFileSync(out('metrics.json'),JSON.stringify(metrics,null,2)+'\n')
  for(const mode of ['no-preference','reduce'])await record(mode)
}finally{
  await browser.close()
  await server.close()
}
