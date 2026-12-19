/* global document,localStorage,NodeFilter,getComputedStyle,Range,scrollTo,innerHeight,innerWidth,console */
// Run from the project root after npm run build. Read-only production preview, isolated data.
import {chromium} from 'playwright'
import {preview} from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import {setTimeout as wait} from 'node:timers/promises'

import {argv} from 'node:process'
const current=argv.includes('--m72')
const root=current?'docs/qa/m72':'docs/qa/m71-polish'
const out=(file)=>path.join(root,file)
const seed=fs.readFileSync('e2e/fictional-m71.json','utf8')
const server=await preview({preview:{host:'127.0.0.1',port:4191,strictPort:true}})
const url='http://127.0.0.1:4191/'
const browser=await chromium.launch()
const metrics=[]
const screens=['home','activity','plan','insights','settings','grow','forecast','what-if','quick-add','buy']
const advanced=['progress','goals','wallets','debts','regular','limits','wishlist','spending','feasibility','breakdown','observations']
fs.mkdirSync(out('after'),{recursive:true})

async function profile(width,theme){
  const height=width===1440?900:844
  const c=await browser.newContext({viewport:{width,height},locale:'en-IN',timezoneId:'Asia/Kolkata',colorScheme:theme,
    reducedMotion:'reduce',serviceWorkers:'block'})
  await c.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort())
  await c.addInitScript(({seed,theme})=>{
    localStorage.setItem('moneywise:workspace:normal:v1',seed)
    localStorage.setItem('moneywise:device:v1',JSON.stringify({theme}))
  },{seed,theme})
  const p=await c.newPage()
  p.setDefaultTimeout(12000)
  await p.clock.install({time:new Date('2026-12-13T06:30:00Z')})
  const click=n=>p.getByRole('button',{name:n,exact:true}).first().click()
  const escape=()=>p.keyboard.press('Escape')
  const go=async s=>{
    await p.goto(url+'#/'+s)
    await p.locator('main h1').waitFor()
    await p.waitForFunction(()=>![...document.querySelectorAll('main p')].some(p=>/^Opening (Grow|Money ahead|History)…$/.test(p.textContent)))
    await p.evaluate(()=>document.fonts.ready)
    await p.mouse.move(0,0)
    await wait(160)
  }
  async function take(name,full=false){
    if(current && (full || ((width===390?theme==='dark':theme==='light') && !['home-default','plan-default','insights-default','grow-default','quick-add-food','spending-default','buy-price-250'].includes(name)) ||
        (!name.endsWith('-default')&&!['quick-add-food','notes','picker','Add to savings','buy-price-250','buy-price-400','buy-price-1000','growth-loss','review-repayment','sandbox','money','saved','release'].includes(name))))return
    await wait(90)
    const file=out('after/'+name+'-'+width+'-'+theme+'-'+(full?'full':'view')+'.png')
    if(full) {
      const contentHeight=await p.evaluate(()=>document.documentElement.scrollHeight)
      await p.setViewportSize({width,height:contentHeight})
      await p.evaluate(()=>scrollTo(0,0))
    }
    await p.screenshot({path:file,fullPage:full})
    if(full)await p.setViewportSize({width,height})
  }
  return {p,c,click,go,escape,take,width,height,theme}
}

// Same main/dialog scope, word geometry, financial regex and control rules as M7.
async function measure(p){
  return p.evaluate(()=>{
    const ui=[...document.querySelectorAll('dialog[open]')].at(-1)||document.querySelector('main')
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


const results = []
// Check painted foreground/background pairs on opaque application surfaces.
function contrast() {
  const root = [...document.querySelectorAll('dialog[open]')].at(-1) || document.body
  const samples = []
  const style = node => getComputedStyle(node)
  function background(el) {
    for(let node=el;node;node=node.parentElement) {
      const bg=style(node).backgroundColor
      if(bg.startsWith('rgb(')) return bg
    }
    return 'rgb(255, 255, 255)'
  }
  function light(color) {
    const c=color.match(/[\d.]+/g).map(n=>Number(n)/255)
      .map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
    return .2126*c[0]+.7152*c[1]+.0722*c[2]
  }
  function check(kind,node,fg,bg,minimum) {
    if(!fg.startsWith('rgb('))return
    const a=light(fg),b=light(bg)
    const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05)
    samples.push({kind,fg,bg,ratio,minimum,element:node.localName+'.'+(node.getAttribute('class')||'')})
  }
  for (const e of root.querySelectorAll('*')) {
    if(!e.getClientRects().length || e.closest('script,style,option,.sr-only,:disabled') || style(e).visibility==='hidden') continue
    const s=style(e), bg=background(e)
    if(e.matches('input:not([type=range],[type=radio],[type=checkbox]),select') ||
        [...e.childNodes].some(n=>n.nodeType===3 && n.textContent.trim())) {
      check('text',e,s.color,bg,4.5)
    }
    if(e.matches('input[placeholder]'))check('placeholder',e,getComputedStyle(e,'::placeholder').color,bg,4.5)
    if(e.matches('button svg,a svg,.sign svg')) check('icon',e,s.color,bg,3)
    if(e.matches('input,select,.outline,.choices button') && parseFloat(s.borderTopWidth)>0)
      check('edge',e,s.borderTopColor,background(e.parentElement),3)
    if(e.matches('.mix span,.mix'))check('allocation',e,s.backgroundColor,background(e.closest('.mix').parentElement),3)
    if(e.matches('.track span'))check('bar',e,s.backgroundColor,background(e.parentElement),3)
    if(e.matches('svg[role=img] polyline,svg[role=img] circle[stroke-dasharray]'))check('plot',e,s.stroke,bg,3)
  }
  return samples
}

async function audit(width,theme){
  const {p,c,click,go,escape,take,height}=await profile(width,theme)
  const btn = name=>p.getByRole('button',{name,exact:true}).first()
  async function sample(state,save=false,full=false){
    await wait(100)
    if(await p.getByText(/Opening (practice|Grow)/).count()) throw Error('Unresolved '+state)
    if(save)await take(state,full)
    {
      const pairs=await p.evaluate(contrast)
      results.push({width,theme,state,pairs})
      const bad=pairs.filter(s=>s.ratio<s.minimum)
      if(bad.length)console.log(theme,state,bad[0])
    }
  }
  async function sheet(label,name,save=false){
    await click(label)
    await p.locator('dialog[open]').waitFor()
    if(name==='sandbox')await p.locator('.practice .projection strong').waitFor()
    await sample(name,current||save)
    await escape()
  }
  try {
    for(const screen of [...screens,...advanced]){
      await go(screen==='quick-add'?'home':screen)
      if(screen==='quick-add'){await click('Quick Add');await p.locator('dialog[open]').waitFor()}
      if(screen==='grow')await btn('Practice investing').waitFor()
      if(screen==='progress')await p.locator('.badges').waitFor()
      await p.evaluate(()=>scrollTo(0,0))
      const name=screen+'-default'
      if(current)console.log(width,theme,screen)
      const save=current||!['observations','feasibility','spending','what-if','wishlist','breakdown','goals','forecast'].includes(screen)
      await sample(name,save)
      const stats=await measure(p)
      metrics.push({screen,width,height,theme,...stats})
      if(save&&stats.scroll_height>height&&screen!=='quick-add')await take(name,true)
      if(screen==='home')await sheet('My money breakdown','money',true)
      if(screen==='quick-add'){
        await p.locator('.amount-input').fill('30')
        await click('Food')
        await sample('quick-add-food',true)
        if(current){
          await p.getByRole('combobox',{name:'Wallet'}).click()
          await p.locator('.pick-list').waitFor()
          await sample('picker',true)
          await escape()
          await p.locator('.pick-list').waitFor({state:'detached'})
        }
        await click('Repeat')
        await sample('repeat')
        await click('Repeat')
        await p.locator('dialog summary').click()
        await sample('notes',current)
        await p.locator('.amount-input').fill('-5')
        await sample('invalid')
        await escape()
        await sample('discard')
        await click('Discard')
      }
      if(screen==='activity'){
        await sheet('Filters','filters')
        await sheet('Calendar','calendar')
        await p.locator('.entries button').first().click()
        await sample('edit')
        await click('Delete entry')
        await sample('delete')
        await click('Cancel')
        await escape()
      }
      if(screen==='plan'){
        for(const label of ['Edit goal','Add to savings','Use savings'])await sheet(label,label)
      }
      if(screen==='spending')await sheet('Update upcoming costs','costs')
      if(screen==='buy'){
        for(const price of ['100','250','400','1000']){
          await p.locator('.price input').first().fill(price)
          await sample('buy-price-'+price,true)
          if(price==='250')await take('buy-price-250',true)
          if(price==='400'){
            await sheet('Money details','purchase-details')
            await sheet('Save for later','save-later')
            await click('Record purchase')
            await click('Food')
            await click('Save ₹400')
            await btn('Confirm release').waitFor()
            await sample('release',current)
            await click('Cancel')
            await escape()
            await click('Discard')
          }
        }
      }
      if(screen==='debts'){
        await click('Pay back')
        await p.getByLabel('Repayment (₹)').fill('20')
        await click('Save repayment')
        await sample('review-repayment',true)
        await escape()
      }
      if(screen==='forecast'){
        await sheet('Change assumptions','assumptions')
        await sheet('Daily path & goals','daily')
      }
      if(screen==='grow'){
        await click('Loss -5%')
        await p.evaluate(()=>scrollTo(0,0))
        await sample('growth-loss',true)
        for(const label of ['Start earlier','What if it loses value?','Ways to save and invest','Prices rise over time','Spread your money','Spot a scam']){
          await sheet(label,label)
        }
        await sheet('Practice investing','sandbox',true)
      }
      if(screen==='progress'){
        await p.getByText('Review and learn').click()
        await sample('learning')
      }
    }
    // Use the product's normal save path to demonstrate an earned badge.
    await go('home')
    await click('Quick Add')
    await p.locator('.amount-input').fill('30')
    await click('Food')
    await click('Save ₹30')
    await p.locator('.toast').waitFor()
    await sample('saved',current)
    await go('progress')
    await p.locator('.earned').first().waitFor()
    await sample('progress-earned',true,true)
  }finally{await c.close()}
}
try{
  for(const width of [390,1440])for(const theme of ['light','dark']){
    console.log(width,theme)
    await audit(width,theme)
  }
  fs.writeFileSync(out('metrics.json'),JSON.stringify(metrics,null,2)+'\n')
  const rows=['width,theme,state,kind,samples,minimum_ratio,threshold,failures']
  for(const {width,theme,state,pairs} of results){
    for(const kind of new Set(pairs.map(s=>s.kind))){
      const group=pairs.filter(s=>s.kind===kind)
      rows.push([width,theme,state,kind,group.length,Math.min(...group.map(s=>s.ratio)).toFixed(3),
        group[0].minimum,group.filter(s=>s.ratio<s.minimum).length].join(','))
    }
  }
  fs.writeFileSync(out('contrast.csv'),rows.join('\n')+'\n')
}finally{
  await browser.close()
  await server.close()
}
