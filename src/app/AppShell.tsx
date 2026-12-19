import { LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from 'motion/react'
import { displayDate } from '../application/overview'
import {Drafts} from './useDraft'
import { Confirmation } from './Sheet'
import { Offline } from './Offline'
const FinanceTools=lazy(()=>import('./FinanceTools'))
import { lazy, Suspense } from 'react'
const WhatIf=lazy(()=>import('./Planning').then(m=>({default:m.WhatIf})))
const Budgets=lazy(()=>import('./Review').then(m=>({default:m.Budgets})))
import { Dashboard } from './Dashboard'
const Celebration=lazy(()=>import('./Celebration'))
const EditorDialog=lazy(()=>import('./EditorDialog').then(m=>({default:m.EditorDialog})))
import { downloadOriginal, useTracker } from './useTracker'
import { WorkspaceError } from '../storage/repository'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
  ChartNoAxesColumn, House, List, Monitor, Moon, CircleCheck, Plus, Settings, Sun, Target, Wallet,
} from 'lucide-react'
import {
  appearanceOptions, devicePreferencesKey, readAppearance, resolveAppearance,
} from './appearance'
import type { Appearance } from './appearance'
import { parent,primaryRoutes, routeFromHash, routeHref, routeTitles } from './routes'
import type { Route } from './routes'

const Activity=lazy(()=>import('./Activity').then(m=>({default:m.Activity})))
const Categories=lazy(()=>import('./Personal').then(m=>({default:m.Categories})))
const Wishlist=lazy(()=>import('./Personal').then(m=>({default:m.Wishlist})))
const Habits=lazy(()=>import('./Habits'))
const BeforeYouBuy = lazy(()=>import('./BeforeYouBuy'))
const Feedback = lazy(()=>import('./Feedback'))
const Transfer = lazy(()=>import('./Transfer'))
const Forecast=lazy(()=>import('./Forecast'))
const Grow = lazy(() => import('./Grow'))
const navIcons = {
  home: House,
  activity: List,
  plan: Target,
  insights: ChartNoAxesColumn,
}

const schemeQuery = '(prefers-color-scheme: dark)'
const appearanceLabels: Record<Appearance, string> = { system: 'System', light: 'Light', dark: 'Dark' }

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function getHash() {
  return window.location.hash
}

function subscribeToSystemAppearance(onChange: () => void) {
  const media = window.matchMedia(schemeQuery)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getSystemIsDark() {
  return window.matchMedia(schemeQuery).matches
}

function subscribeToNothing() {
  return () => {}
}

function AppearanceSettings({ preference, onChange }: {
  preference: Appearance
  onChange: (value: Appearance) => void
}) {
  const index = Math.max(0, appearanceOptions.indexOf(preference))
  return (
    <fieldset className="appearance-card" aria-describedby="appearance-description">
      <legend>Appearance</legend>
      <p id="appearance-description" className="muted">System follows this device’s light or dark setting.</p>
      <div
        className="appearance-choices seg-track"
        style={{
          '--seg-count': appearanceOptions.length,
          '--seg-index': index,
        } as React.CSSProperties}
      >
        <span className="seg-indicator" aria-hidden="true" />
        {appearanceOptions.map((option) => {
          const OptionIcon = option === 'light' ? Sun : option === 'dark' ? Moon : Monitor
          return (
            <label key={option} className="appearance-option seg-btn">
              <input
                type="radio"
                name="appearance"
                value={option}
                checked={preference === option}
                onChange={() => onChange(option)}
              />
              <span><OptionIcon size={15} aria-hidden="true" />{appearanceLabels[option]}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

function RoutePlaceholder({ lines = 3 }: { lines?: number }) {
  return (
    <div className="route-placeholder" aria-busy="true" aria-label="Loading section">
      <span className="skeleton skeleton-title" aria-hidden="true" />
      {Array.from({ length: lines }, (_, i) => (
        <span key={i} className="skeleton skeleton-card" aria-hidden="true" />
      ))}
    </div>
  )
}

export function AppShell() {
  const tracker = useTracker()
  const [drafts,setDrafts]=useState(()=>new Map<string,unknown>())
  const [wish, setWish] = useState<{label:string,amountPaise:number,mode:string}>()
  const [growSeed, setSeed] = useState<{mode:string,amount:number}>()
  const { data, store, problem, notice, editor, today } = tracker
  const demo = tracker.mode === 'demo'
  const reduced = useReducedMotion()
  const hash = useSyncExternalStore(subscribeToHash, getHash)
  const route = routeFromHash(hash)
  useEffect(()=>{
    function clearSeed(event:HashChangeEvent){
      const from=routeFromHash(new URL(event.oldURL).hash)
      if(from==='buy')setWish(undefined)
      if(from==='grow')setSeed(undefined)
    }
    window.addEventListener('hashchange',clearSeed)
    return ()=>window.removeEventListener('hashchange',clearSeed)
  },[])
  const previousRoute = useRef<Route>(route)
  const main = useRef<HTMLElement>(null)
  const [preference, setPreference] = useState(
    () => readAppearance(document.documentElement.dataset.theme),
  )
  const systemIsDark = useSyncExternalStore(
    preference === 'system' ? subscribeToSystemAppearance : subscribeToNothing,
    getSystemIsDark,
  )
  const [storageFailed, setStorageFailed] = useState(false)
  const resolvedAppearance = resolveAppearance(preference, systemIsDark)
  const nextAppearance = resolvedAppearance === 'dark' ? 'light' : 'dark'

  const positions=useRef(new Map<Route,number>())
  useLayoutEffect(()=>{
    const prior=history.scrollRestoration
    history.scrollRestoration='manual'
    return ()=>{history.scrollRestoration=prior}
  },[])
  useLayoutEffect(() => {
    if (hash && hash !== routeHref(route)) {
      window.history.replaceState(window.history.state, '', routeHref(route))
    }
    document.title = route === 'home' ? 'MoneyWise' : `${routeTitles[route]} · MoneyWise`
    if (route !== previousRoute.current) {
      const old=previousRoute.current
      previousRoute.current = route
      main.current?.focus({preventScroll:true})
      const restore=history.state?.visited || parent(old)===route
      const top=restore ? positions.current.get(route)??0 : 0
      const jump=()=>window.scrollTo({top,behavior:'instant'})
      jump()
      if(top>scrollY+1 && main.current){
        const observer=new ResizeObserver(()=>{jump();if(scrollY+1>=top)observer.disconnect()})
        observer.observe(main.current)
        const timer=setTimeout(()=>observer.disconnect(),800)
        return ()=>{observer.disconnect();clearTimeout(timer)}
      }
    }
    return undefined
  }, [hash, route])
  useLayoutEffect(()=>{
    history.replaceState({...history.state,visited:true},'')
    const remember=()=>positions.current.set(route,window.scrollY)
    window.addEventListener('scroll',remember)
    return ()=>window.removeEventListener('scroll',remember)
  },[route])

  useEffect(()=>{
    if(reduced || !notice?.row)return
    const element=Array.from(document.querySelectorAll<HTMLElement>('[data-entry]')).find(el=>el.dataset.entry===notice.row)
    const animation=element?.animate([{opacity:.45,transform:'translateY(-4px)'},{opacity:1,transform:'none'}],{duration:180})
    return ()=>animation?.cancel()
  },[notice,reduced])

  function changeAppearance(value: Appearance) {
    document.documentElement.dataset.theme = value
    setPreference(value)
    try {
      window.localStorage.setItem(devicePreferencesKey, JSON.stringify({ theme: value }))
      setStorageFailed(false)
    } catch {
      setStorageFailed(true)
    }
  }

  const explore = <button className="text-button explore" onClick={() => {setDrafts(new Map());tracker.switchMode('demo')}}>
    Explore demo</button>

  return (
    <Drafts.Provider value={drafts}>
    <MotionConfig reducedMotion="user">
    <LazyMotion features={domAnimation}>
    <div className="app-shell bg-canvas text-ink">
      <a className="skip-link mw-focusable" href="#main-content" onClick={(event) => {
        event.preventDefault()
        main.current?.focus()
      }}>Skip to content</a>

      <header className="app-header flex items-center justify-between">
        <a href={routeHref('home')} className="brand mw-focusable" aria-label="MoneyWise home">
          <span className="brand-mark" aria-hidden="true"><Wallet size={20} strokeWidth={2} /></span>
          <span>moneywise<span className="brand-dot">.</span></span>
        </a>
        <div className="header-actions flex items-center">
          <button
            className="icon-button theme-toggle mw-focusable"
            type="button"
            aria-label={`Switch to ${nextAppearance} appearance`}
            data-next={nextAppearance}
            onClick={() => changeAppearance(nextAppearance)}
          >
            <span className="theme-icon-stack" aria-hidden="true">
              <Moon size={20} className={nextAppearance === 'dark' ? 'is-visible' : 'is-hidden'} />
              <Sun size={20} className={nextAppearance === 'light' ? 'is-visible' : 'is-hidden'} />
            </span>
          </button>
          <a
            className="icon-button mw-focusable"
            href={routeHref('settings')}
            aria-label="Settings"
            aria-current={route === 'settings' ? 'page' : undefined}
          >
            <Settings size={22} aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="app-rail">
        <nav className="app-nav" aria-label="Main navigation">
          {primaryRoutes.map((destination) => {
            const Icon = navIcons[destination]
            return (
              <a
                key={destination}
                className="nav-item mw-focusable"
                href={routeHref(destination)}
                aria-current={route === destination ? 'page' : parent(route)===destination ? 'location' : undefined}
              >
                <Icon size={21} aria-hidden="true" />
                <span>{routeTitles[destination]}</span>
              </a>
            )
          })}
        </nav>
        <m.button className="quick-add" type="button" aria-label="Quick Add" disabled={!store || Boolean(problem)}
          whileTap={reduced ? {} : { scale: 0.97 }} onClick={() => tracker.open({ kind: 'entry' })}>
          <Plus size={21} aria-hidden="true" />
          <span><span className="quick-prefix">Quick </span>Add</span>
        </m.button>
      </div>

      <main id="main-content" className="main-content" tabIndex={-1} ref={main}>
        <div className="content-width">
          {demo && <m.aside aria-label="Fictional workspace" className="demo-bar line"
            initial={reduced ? false : { y: -6, opacity: 0.9 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : .16 }}>
            <strong><i className="demo-dot" aria-hidden="true" />Demo <span>· Fictional money</span></strong>
            <button type="button" disabled={!store || Boolean(problem)} onClick={()=>tracker.resetDemo(()=>setDrafts(new Map()))}>Reset demo</button>
            <button type="button" onClick={() => {setDrafts(new Map());tracker.switchMode('normal')}}>Exit demo</button>
          </m.aside>}
          {route !== 'buy' && <div className="line page-title"><h1>{routeTitles[route]}</h1>
            {!demo && route === 'home' ? explore : <time dateTime={today}>{displayDate(today)}</time>}
          </div>}
          <p className="storage-status" role="status">
            {storageFailed ? 'Appearance changed for this tab. Your browser could not save it.' : ''}
          </p>
          {problem && <div className="warning" role="alert">
            <strong>{problem.code === 'stale' ? 'Records changed. Use one editing tab at a time.' : 'Check browser storage'}</strong>
            <p>{problem.message}</p>
            <div className="actions">
              <button className="outline" onClick={()=>{setDrafts(new Map());tracker.retry()}}>{problem.code === 'stale' ? 'Reload records' : 'Try again'}</button>
              {['malformed', 'unsupported'].includes(problem.code) && <button className="outline" onClick={() => {
                try { downloadOriginal(tracker.mode) } catch { tracker.setProblem(new WorkspaceError('unavailable')) }
              }}>Download original text</button>}
            </div>
          </div>}
          {data && data.futureIds.length > 0 && <p className="warning">Some entries are dated in the future. Check the device date or correct them in History.</p>}
          <m.div key={tracker.mode + route} initial={reduced ? false : { opacity: .85 }}
            inert={Boolean(problem) && route !== 'settings'}
            animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : 0.14 }}>
            {data && route==='home' && <Dashboard route={route} workspace={data.workspace} open={tracker.open} today={today}
              demo={demo} act={tracker.act} />}
            {data && ['wallets','goals','regular','debts'].includes(route) ?
              <section className="panel single extra"><a className="back-link" href="#/plan">← Back to Plan</a>
                <Suspense fallback={<RoutePlaceholder lines={2}/>}><FinanceTools tool={route==='wallets'?'Wallets':route==='goals'?'Goal priority and transfers':route==='debts'?'Borrow and lend':'Recurring entries'} workspace={data.workspace} act={tracker.act} today={today} open={tracker.open}/></Suspense>
              </section>
            : route === 'settings' ? <section className="settings-list">
              <AppearanceSettings preference={preference} onChange={changeAppearance} />
              {data && !problem && <Suspense fallback={<RoutePlaceholder lines={1}/>}><Categories workspace={data.workspace} act={tracker.act}/></Suspense>}
              {store && data && !problem && <Suspense fallback={<RoutePlaceholder lines={2}/>}>
                <Transfer key={tracker.mode} store={store} data={data} saved={(state,text)=>{setDrafts(new Map());tracker.saved(state,text)}} report={tracker.setProblem}/>
              </Suspense>}
              <Offline/>
              {!demo&&explore}
              <p className="muted privacy">Use fictional amounts. Records stay in this browser. Clearing site data removes them. Edit in one tab at a time.</p>
            </section> : data && route !== 'home' && (route === 'grow'
              ? <Suspense fallback={<RoutePlaceholder lines={3}/>}><Grow mode={tracker.mode} act={tracker.act} earned={data.workspace.achievementEvents.some(e=>e.kind==='learning')} seed={growSeed?.mode===tracker.mode ? growSeed.amount : undefined} /></Suspense>
              : route==='forecast'
              ? <Suspense fallback={<RoutePlaceholder lines={2}/>}><Forecast workspace={data.workspace} today={today}/></Suspense>
              : route === 'what-if'
              ? <Suspense fallback={<RoutePlaceholder lines={2}/>}><WhatIf workspace={data.workspace} today={today} open={tracker.open} /></Suspense>
              : route === 'buy'
              ? <Suspense fallback={<RoutePlaceholder lines={2}/>}><BeforeYouBuy key={data.workspace.transactions.length} act={tracker.act} wish={wish?.mode===tracker.mode ? wish:undefined} grow={amount => { drafts.delete('growAmount');drafts.delete('monthly');drafts.delete('duration');drafts.delete('growYears');setSeed({mode:tracker.mode,amount}); location.hash='#/grow' }} workspace={data.workspace} open={tracker.open} today={today} /></Suspense>
              : route === 'activity'
              ? <Suspense fallback={<RoutePlaceholder lines={3}/>}><Activity today={today} workspace={data.workspace} open={tracker.open} /></Suspense>
              : route==='wishlist'||route==='limits'? <a className="back-link" href="#/plan">← Back to Plan</a>
              : <Dashboard route={route} workspace={data.workspace} open={tracker.open} today={today} />)}
            {data && route === 'limits' && <Suspense fallback={<RoutePlaceholder lines={2}/>}><Budgets workspace={data.workspace} today={today} act={tracker.act} /></Suspense>}
            {data && route==='wishlist' && <Suspense fallback={<RoutePlaceholder lines={1}/>}><Wishlist workspace={data.workspace} today={today} act={tracker.act}
              preview={w=>{setWish({...w,mode:tracker.mode}); location.hash='#/buy'}}/></Suspense>}
            {data && route==='progress' && <Suspense fallback={<RoutePlaceholder lines={2}/>}><Habits workspace={data.workspace} today={today} act={tracker.act}/></Suspense>}
          </m.div>
        </div>
      </main>
      {tracker.review && <Confirmation {...tracker.review}/>}
      {editor && store && <Suspense fallback={null}><EditorDialog editor={editor} store={store} today={today} close={tracker.close}
        saved={(state,text)=>{if(editor.kind==='entry')drafts.delete('price');tracker.saved(state,text)}} problem={problem} report={tracker.setProblem} /></Suspense>}
      <div aria-live="polite" className="notification">
        {notice&&(notice.win||notice.levelUp>0)&&<Suspense fallback={null}>
          <Celebration key={notice.id} notice={notice} dismiss={tracker.dismiss}/>
        </Suspense>}
        {notice && <m.div className="toast" key={notice.id} initial={reduced ? false : { y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : 0.16 }}>
          {reduced?<CircleCheck size={20} aria-hidden />:<Suspense fallback={<CircleCheck size={20} aria-hidden/>}>
            <Feedback notice={notice}/></Suspense>}
          <span data-feedback={notice.effect}>{notice.text}
            {notice.mark>0 && <small>Goal milestone · {notice.mark}%</small>}
            {notice.gain>0 && <m.small initial={reduced?false:{y:7,opacity:0}} animate={{y:0,opacity:1}}
              transition={{duration:reduced?0:.32}}>+{notice.gain} HP{notice.levelUp?' · Level '+notice.levelUp:''}</m.small>}
            {notice.badge && <small>{notice.badge}</small>}
          </span>
          {tracker.suggestion&&<div className="follow">
            <button onClick={tracker.respond}>{tracker.suggestion.kind==='save'?'Save toward '+tracker.suggestion.title:'Was this a planned cost?'}</button>
            <button aria-label="Dismiss suggestion" onClick={tracker.dismiss}>×</button>
          </div>}
          {notice.undo && <button onClick={tracker.undo}>Undo</button>}
        </m.div>}
      </div>
    </div>
    </LazyMotion>
    </MotionConfig>
    </Drafts.Provider>
  )
}
