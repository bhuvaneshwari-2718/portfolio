import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Box, Menu, Monitor, Search, Settings2, TerminalSquare, X } from 'lucide-react'
import '@fontsource-variable/space-grotesk/wght.css'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/jetbrains-mono/wght.css'
import './styles.css'
import { pages, person, projects, resumeUrl, skills } from './content'
import { Palette, Settings, Terminal } from './dialogs'
import Home from './home'
import { type Mode, usePreferences } from './preferences'
const Explore=lazy(()=>import('./explore'))
const About=lazy(()=>import('./pages').then(module=>({default:module.About})))
const Skills=lazy(()=>import('./pages').then(module=>({default:module.Skills})))
const Projects=lazy(()=>import('./pages').then(module=>({default:module.Projects})))
const Project=lazy(()=>import('./pages').then(module=>({default:module.Project})))
const Experience=lazy(()=>import('./pages').then(module=>({default:module.Experience})))
const Playground=lazy(()=>import('./pages').then(module=>({default:module.Playground})))
const Resume=lazy(()=>import('./pages').then(module=>({default:module.Resume})))
const Contact=lazy(()=>import('./pages').then(module=>({default:module.Contact})))
const NotFound=lazy(()=>import('./pages').then(module=>({default:module.NotFound})))
const descriptions:Record<string,string>={'/about':'About Bhuvaneshwari M., Java Full Stack Developer.','/skills':'Explore my Java, Spring Boot, React and database toolkit.','/projects':'Explore selected full-stack, AI and responsive web projects.','/experience':'Internship, computer science education and professional training.','/playground':'Try API Guardian, an interactive simulation of retries and idempotency.','/resume':'Professional summary, internship and education.','/contact':'Contact Bhuvaneshwari M. for full-stack development opportunities.'}
class RouteBoundary extends Component<{children:ReactNode},{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){
    return this.state.failed ? <div className="loading" role="alert"><p>This page couldn’t load.</p><button className="button outline" onClick={()=>window.location.reload()}>Reload page</button></div> : this.props.children
  }
}
function Brand(){return <Link className="brand" to="/" aria-label="BM. — Bhuvaneshwari M. home">BM<span>.</span></Link>}
function App(){
  const [preferences,setPreferences]=usePreferences()
  const [overlay,setOverlay]=useState<'palette'|'settings'|'terminal'|null>(null)
  const [menu,setMenu]=useState(false)
  const location=useLocation()
  const navigate=useNavigate()
  const mainRef=useRef<HTMLElement>(null)
  const previousPath=useRef(location.pathname)
  const setMode=(mode:Mode)=>setPreferences(previous=>({...previous,mode}))
  const {mode,reduced,sound}=preferences
  useEffect(()=>{
    function handle(event:KeyboardEvent){
      if(event.key==='Escape' && !event.defaultPrevented && !document.querySelector('dialog[open]') && location.pathname==='/' && mode==='explore')setMode('recruiter')
      if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();setOverlay(value=>value==='palette'?null:'palette')}
    }
    window.addEventListener('keydown',handle)
    return ()=>window.removeEventListener('keydown',handle)
  },[location.pathname,mode])
  useEffect(()=>{
    const path=location.pathname
    const project=projects.find(item=>'/projects/'+item.id===path)
    const page=pages.find(([,url])=>url===path)
    const label=project?.name||page?.[0]||'Page unavailable'
    const title=(path==='/'?'':label+' | ')+person.name+' — '+person.role
    const description=project?.title||descriptions[path]||person.summary
    document.title=title
    document.querySelector('meta[name="description"]')?.setAttribute('content',description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content',title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content',description)
    if(previousPath.current!==path){
      mainRef.current?.focus({preventScroll:true})
      previousPath.current=path
    }
    if(!location.hash)window.scrollTo(0,0)
    setMenu(false)
  },[location.pathname,location.hash])
  const items=[
    ...pages.map(([label,to])=>({label,hint:'Page',run:()=>navigate(to)})),
    ...projects.map(project=>({label:project.name,hint:'Project',run:()=>navigate('/projects/'+project.id)})),
    ...skills.map(skill=>({label:skill,hint:'Technology',run:()=>navigate('/skills?tech='+encodeURIComponent(skill))})),
    {label:mode==='explore'?'Switch to Recruiter Mode':'Switch to Explore Mode',hint:'Preference',run:()=>setMode(mode==='explore'?'recruiter':'explore')},
    {label:'Toggle reduced motion',hint:'Preference',run:()=>setPreferences(previous=>({...previous,reduced:!previous.reduced}))},
    {label:'Developer terminal',hint:'Tool',run:()=>setOverlay('terminal')},
    ...(resumeUrl?[{label:'Download resume',hint:'PDF',run:()=>{const anchor=document.createElement('a');anchor.href=resumeUrl;anchor.download='';anchor.click()}}]:[]),
  ]
  return <div className={'site '+mode} data-reduced={reduced}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="shell">
      <header className="topbar">
        <div className="brand-group"><Brand/><Link className="brand-name" to="/">{person.name}</Link></div>
        <button className="icon-button menu-toggle" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} aria-controls="main-nav" onClick={()=>setMenu(value=>!value)}>{menu?<X/>:<Menu/>}</button>
        <nav id="main-nav" className={menu?'primary-nav open':'primary-nav'} aria-label="Main navigation">{pages.map(([label,to])=><NavLink end={to==='/'} key={to} to={to}>{to==='/'&&mode==='explore'?'Core':label}</NavLink>)}</nav>
        <div className="top-controls"><div className="mode-switch" aria-label="Experience mode"><button className="recruiter-toggle" aria-pressed={mode==='recruiter'} onClick={()=>setMode('recruiter')}><Monitor size={14}/> Recruiter</button><button className="explore-toggle" aria-pressed={mode==='explore'} onClick={()=>setMode('explore')}><Box size={14}/> Explore</button></div><button className="icon-button settings-button" aria-label="Preferences" onClick={()=>setOverlay('settings')}><Settings2 size={15}/></button></div>
      </header>
      <main ref={mainRef} id="main-content" tabIndex={-1} className={location.pathname==='/'?'home-main':'page-main'}>
        {location.pathname==='/'&&mode==='recruiter'&&<button className="quick-command" onClick={()=>setOverlay('palette')} aria-label="Ctrl + K — Open command palette"><kbd>Ctrl + K</kbd></button>}
        <RouteBoundary key={location.pathname}><Suspense fallback={<p className="loading" role="status">Loading page…</p>}><Routes>
          <Route path="/" element={mode==='explore'?<Explore reduced={reduced} setMode={setMode}/>:<Home setMode={setMode} reduced={reduced} sound={sound}/>}/>
          <Route path="/about" element={<About/>}/><Route path="/skills" element={<Skills/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:id" element={<Project key={location.pathname}/>}/><Route path="/experience" element={<Experience/>}/><Route path="/playground" element={<Playground reduced={reduced} sound={sound}/>}/><Route path="/resume" element={<Resume/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/>
        </Routes></Suspense></RouteBoundary>
      </main>
      <footer className="footer"><div className="brand-group"><Brand/><span>{person.name} — {person.role}</span></div><nav aria-label="Footer navigation">{pages.map(([label,to])=><Link to={to} key={to}>{label}</Link>)}</nav><div className="footer-tools"><button className="button outline" onClick={()=>setOverlay('palette')}><Search size={15}/> <span>Command palette</span></button><button className="icon-button" aria-label="Developer terminal" onClick={()=>setOverlay('terminal')}><TerminalSquare size={19}/></button><label className="check"><input type="checkbox" checked={reduced} onChange={event=>setPreferences(previous=>({...previous,reduced:event.target.checked}))}/> Reduced motion</label></div></footer>
    </div>
    {overlay==='palette'&&<Palette items={items} close={()=>setOverlay(null)}/>}
    {overlay==='terminal'&&<Terminal close={()=>setOverlay(null)} updateMode={setMode}/>}
    {overlay==='settings'&&<Settings close={()=>setOverlay(null)} preferences={preferences} update={setPreferences}/>}
  </div>
}
createRoot(document.getElementById('root')!).render(<BrowserRouter><App/></BrowserRouter>)
