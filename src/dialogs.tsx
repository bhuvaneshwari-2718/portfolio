import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, Command, Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { career, pages, person, projects, resumeUrl, skills } from './content'
import { defaults, type Preferences } from './preferences'

export function Dialog({title,onClose,children}:{title:string;onClose:()=>void;children:ReactNode}) {
  const ref=useRef<HTMLDialogElement>(null)
  useLayoutEffect(()=>{
    const dialog=ref.current
    const previous=document.activeElement
    dialog?.showModal()
    dialog?.querySelector<HTMLElement>('[data-dialog-focus]')?.focus()
    return ()=>{dialog?.close();if(previous instanceof HTMLElement)previous.focus()}
  },[])
  return <dialog ref={ref} aria-label={title} onCancel={event=>{event.preventDefault();onClose()}} onClick={event=>{if(event.target===event.currentTarget)onClose()}}><div className="dialog-body"><header><h2>{title}</h2><button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={20}/></button></header>{children}</div></dialog>
}
type CommandItem={label:string;hint:string;run:()=>void}
export function Palette({items,close}:{items:CommandItem[];close:()=>void}) {
  const [query,setQuery]=useState('')
  const [index,setIndex]=useState(0)
  const matching=items.filter(item=>(item.label+' '+item.hint).toLowerCase().includes(query.trim().toLowerCase()))
  useEffect(()=>{document.getElementById('command-option-'+index)?.scrollIntoView({block:'nearest'})},[index])
  function pick(item:CommandItem){close();item.run()}
  return <Dialog title="Command palette" onClose={close}><div className="palette-search"><Search size={20}/><input data-dialog-focus value={query} onChange={event=>{setQuery(event.target.value);setIndex(0)}} aria-label="Search commands" aria-controls="command-results" aria-activedescendant={matching.length?'command-option-'+index:undefined} aria-autocomplete="list" role="combobox" aria-expanded="true" placeholder="Search pages, projects or technologies" onKeyDown={event=>{
    if(!matching.length)return
    if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();setIndex((matching.length+index+(event.key==='ArrowDown'?1:-1))%matching.length)}
    if(event.key==='Enter'){event.preventDefault();pick(matching[index])}
  }}/></div><ul className="command-results" id="command-results" role="listbox" aria-label="Matching commands">{matching.length?matching.map((item,i)=><li key={item.label+'-'+item.hint} id={'command-option-'+i} aria-selected={index===i} role="option" onMouseDown={event=>event.preventDefault()} onClick={()=>pick(item)}><span>{item.label}</span><small>{item.hint}</small><ArrowUpRight size={15}/></li>):<li role="presentation">No matching commands.</li>}</ul><p className="key-hint"><Command size={14}/> ↑ ↓ to move · Enter to open · Esc to close</p></Dialog>
}
export function Settings({preferences,update,close}:{preferences:Preferences;update:(next:Preferences)=>void;close:()=>void}) {
  return <Dialog title="Preferences" onClose={close}><div className="settings"><fieldset><legend>Experience</legend>{(['recruiter','explore'] as const).map(mode=><label className="check" key={mode}><input type="radio" name="experience" checked={preferences.mode===mode} onChange={()=>update({...preferences,mode})}/>{mode==='recruiter'?'Recruiter':'Explore'} Mode</label>)}</fieldset>
    <label className="check"><input type="checkbox" checked={preferences.reduced} onChange={event=>update({...preferences,reduced:event.target.checked})}/> Reduced motion</label><label className="check"><input type="checkbox" checked={preferences.sound} onChange={event=>update({...preferences,sound:event.target.checked})}/> Simulation sounds</label><p>Use Tab to move between controls and Ctrl+K or Cmd+K to open the command palette.</p><button className="button outline" onClick={()=>update(defaults())}>Reset preferences</button></div></Dialog>
}
const commands=['help','about','skills','projects',...projects.map(project=>project.id),'experience','education','resume','contact','explore','recruiter','clear'] as const
type TerminalCommand=typeof commands[number]
const mappedPages:Partial<Record<TerminalCommand,string>>=Object.fromEntries(pages.filter(([label])=>label!=='Home').map(([label,url])=>[label.toLowerCase(),url]))
export function Terminal({close,updateMode}:{close:()=>void;updateMode:(mode:'explore'|'recruiter')=>void}) {
  const [input,setInput]=useState('')
  const [entries,setEntries]=useState<{command:string;output:ReactNode}[]>([])
  const [history,setHistory]=useState<string[]>([])
  const [position,setPosition]=useState(0)
  function execute(value:string){
    const command=value.trim().toLowerCase() as TerminalCommand
    if(!command)return
    const project=projects.find(item=>item.id===command)
    const summaries:Partial<Record<TerminalCommand,ReactNode>>={
      ...(project?{[command]:project.title}:{}),
      help:commands.join(' · '),about:person.summary,skills:skills.join(' · '),projects:projects.map(project=>project.name).join(' · '),
      experience:career[0].title+' — '+career[0].place+' · '+career[0].dates,
      education:career[1].title+' — '+career[1].place+' · '+career[1].dates,
      resume:resumeUrl?<a href={resumeUrl} download>Download resume PDF</a>:'The resume PDF is currently unavailable.',
      contact:<a href={'mailto:'+person.email}>{person.email}</a>,
      explore:'Explore Mode enabled.',recruiter:'Recruiter Mode enabled.',
    }
    const page=project?'/projects/'+project.id:mappedPages[command] || (command==='education'?'/experience':undefined)
    if(command==='explore'||command==='recruiter')updateMode(command)
    setEntries(previous=>command==='clear'?[]:[...previous,{command,output:<>{Object.hasOwn(summaries,command)?summaries[command]:<>Unknown command. Try <code>help</code>.</>}{page&&<> <Link to={page} onClick={close}>Open page ↗</Link></>}</>}])
    setHistory([...history,command]);setPosition(history.length+1);setInput('')
  }
  return <Dialog title="Developer terminal" onClose={close}><div className="terminal"><div role="log" className="terminal-output"><p>BM. portfolio terminal · Type <code>help</code> to list commands.</p>{entries.map((entry,index)=><div key={index}><strong>› {entry.command}</strong><div>{entry.output}</div></div>)}</div><form onSubmit={event=>{event.preventDefault();execute(input)}}><label htmlFor="terminal-input">›</label><input id="terminal-input" data-dialog-focus aria-label="Terminal command" value={input} onChange={event=>setInput(event.target.value)} onKeyDown={event=>{
    if(event.key==='ArrowUp'||event.key==='ArrowDown'){event.preventDefault();const next=Math.min(history.length,Math.max(0,position+(event.key==='ArrowUp'?-1:1)));setPosition(next);setInput(history[next]||'')}
  }}/><button className="button lime">Run</button></form><div className="terminal-shortcuts">{commands.map(command=><button key={command} onClick={()=>execute(command)}>{command}</button>)}</div></div></Dialog>
}
