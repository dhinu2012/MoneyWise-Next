import {test,expect} from '@playwright/test'
import type {Page} from '@playwright/test'
import {createServer} from 'node:http'
import {readFileSync,readdirSync} from 'node:fs'
import {extname} from 'node:path'
import {fixture} from '../src/tests/fixture'
import {button,field,link,raw} from './journey'

test.use({timezoneId:'Asia/Kolkata',actionTimeout:6000})
async function ready(p:Page){
  await p.waitForFunction(()=>Boolean(navigator.serviceWorker?.controller),null,{timeout:9000})
}
async function inspect(p:Page){
  return p.evaluate(async()=>{
    const keys=await caches.keys()
    const shell=keys.filter(k=>k.startsWith('moneywise-shell:'))
    if(!shell[0])return {keys,count:0,bytes:0,files:[],shell}
    const cache=await caches.open(shell[0])
    const files=(await cache.keys()).map(k=>k.url)
    let bytes=0
    for(const file of files)bytes+=(await (await cache.match(file))!.arrayBuffer()).byteLength
    return {keys,count:files.length,bytes,files,shell}
  })
}
test('complete shell reopens offline, lazy navigation, ledger and savings work through reconnection',async({page:p,context,browserName})=>{
  await p.goto('/')
  await ready(p)
  const report=await inspect(p)
  console.log('offline',browserName,report.count,'files',report.bytes,'bytes')
  expect(report.files.every(f=>new URL(f).origin===new URL(p.url()).origin)).toBe(true)
  expect(report.files.some(f=>f.includes('/Forecast-'))).toBe(true)
  const metadata=await p.evaluate(async()=>{
    const manifest=await (await fetch('./manifest.webmanifest')).json()
    const sizes=await Promise.all(manifest.icons.map(async(icon:{src:string})=>{
      const img=new Image()
      img.src=icon.src
      await img.decode()
      return [img.naturalWidth,img.naturalHeight]
    }))
    return {manifest,sizes}
  })
  expect(metadata.manifest).toMatchObject({display:'standalone',scope:'./',start_url:'./'})
  expect(metadata.sizes).toEqual([[192,192],[512,512],[512,512]])
  await link(p,'Settings').click()
  await p.locator('.offline summary').click()
  await expect(p.locator('.offline [role=status]')).toContainText('Ready to use offline')
  await context.setOffline(true)
  const page=await context.newPage()
  await p.close()
  await page.goto('/')
  await button(page,'Start tracking').click()
  await field(page,'Amount (₹)').fill('1500')
  await button(page,'Pocket money').click()
  await button(page,'Save ₹1,500').click()
  await link(page,'History').click()
  await page.locator('.entries button').first().click()
  await field(page,'Amount (₹)').fill('1200')
  await button(page,'Save changes').click()
  await link(page,'Plan').click()
  await button(page,'Set a goal').click()
  await field(page,'Target amount (₹)').fill('2000')
  await field(page,'Deadline').fill('2030-01-02')
  await button(page,'Create goal').click()
  await button(page,'Add to savings').click()
  await field(page,'Amount (₹)').fill('400')
  await page.locator('dialog').getByRole('button',{name:'Add to savings'}).click()
  await link(page,'Money ahead').click()
  await expect(page.locator('.projection strong')).toHaveText('₹1,200')
  await link(page,'Plan').click()
  await link(page,'Grow').click()
  await page.getByText('Practice investing').click()
  await expect(page.locator('.practice')).toContainText('Loss · -₹500')
  await page.keyboard.press('Escape')
  await link(page,'Home').click()
  await page.reload()
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','20')
  await expect(page.getByText('₹800',{exact:true}).first()).toBeVisible()
  const saved=await raw(page,'normal')
  expect(JSON.parse(saved!).goal.reservedPaise).toBe(40000)
  await context.setOffline(false)
  await page.reload()
  await ready(page)
  expect(await raw(page,'normal')).toBe(saved)
  expect(await raw(page)).toBeNull()
})

test('updating only the shell waits for the draft and preserves v1 through v2',async({page:p,context})=>{
  const mime:Record<string,string>={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'}
  const files=new Set(readdirSync('dist',{recursive:true,encoding:'utf8'}))
  let upgrade=false,broken=false
  const server=createServer((req,res)=>{
    const file=req.url==='/'?'index.html':req.url?.slice(1)??''
    if((broken && file==='mw-180.png')||!files.has(file)||file==='assets'){res.writeHead(404).end();return}
    const content=readFileSync('dist/'+file)
    res.writeHead(200,{'Content-Type':mime[extname(file)]??'text/plain','Cache-Control':'no-store'})
    const version=broken?'broken-':'updated-'
    res.end(file==='sw.js'&&(upgrade||broken)?content.toString().replace("cacheName = prefix + '","cacheName = prefix + '"+version):content)
  })
  await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve))
  try{
    const addr=server.address()
    if(!addr||typeof addr==='string')throw Error('No loopback address')
    const url='http://127.0.0.1:'+addr.port+'/'
    await p.goto(url)
    await ready(p)
    const {transactions,categories,goal,plan,budgets,wishlist,preferences,achievementEvents}=fixture()
    const original=JSON.stringify({schemaVersion:1,revision:4,transactions,categories,goal,plan,budgets,wishlist,preferences,achievementEvents})
    await p.evaluate(async data=>{
      localStorage.setItem('moneywise:workspace:normal:v1',data)
      await caches.open('unrelated-test-cache')
    },original)
    await p.reload()
    await expect(p.getByText('₹900',{exact:true}).first()).toBeVisible()
    const initial=await inspect(p)
    await button(p,'Quick Add').click()
    await field(p,'Amount (₹)').fill('25')
    broken=true
    const outcome=await p.evaluate(async()=>{
      const reg=await navigator.serviceWorker.ready
      const result=new Promise<string>(resolve=>{
        reg.addEventListener('updatefound',()=>{
          const worker=reg.installing!
          worker.addEventListener('statechange',()=>{
            if(worker.state==='redundant'||worker.state==='installed')resolve(worker.state)
          })
        },{once:true})
      })
      await reg.update()
      return result
    })
    expect(outcome).toBe('redundant')
    expect((await inspect(p)).keys).toContain(initial.shell[0])
    expect(await raw(p,'normal')).toBe(original)
    broken=false
    upgrade=true
    await p.evaluate(async()=>{await (await navigator.serviceWorker.ready).update()})
    await p.waitForFunction(async()=>Boolean((await navigator.serviceWorker.ready).waiting),null,{timeout:7000})
    await expect(field(p,'Amount (₹)')).toHaveValue('25')
    expect(await raw(p,'normal')).toBe(original)
    await button(p,'Travel').click()
    await button(p,'Save ₹25').click()
    const saved=await raw(p,'normal')
    expect(JSON.parse(saved!)).toMatchObject({schemaVersion:2,revision:5,goal:{reservedPaise:40000}})
    expect(JSON.parse(saved!).transactions).toHaveLength(6)
    const next=await context.newPage()
    await p.close()
    await next.goto(url)
    await ready(next)
    await expect.poll(async()=>(await inspect(next)).shell).toEqual([expect.stringContaining(':updated-')])
    const after=await inspect(next)
    expect(after.keys).toContain('unrelated-test-cache')
    expect(after.keys).not.toContain(initial.shell[0])
    expect(after.count).toEqual(initial.count)
    expect(await raw(next,'normal')).toBe(saved)
    await expect(next.getByText('₹875',{exact:true}).first()).toBeVisible()
  }finally{server.close();server.closeAllConnections()}
})
