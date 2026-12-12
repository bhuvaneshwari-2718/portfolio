import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { person, projects, resumeUrl } from './content'
import { ProjectArt } from './diagrams'
export function Kicker({children}:{children:React.ReactNode}) {return <p className="kicker">{children}</p>}
export function Tags({items}:{items:readonly string[]}) {return <ul className="tags" aria-label="Technologies">{items.map(item=><li key={item}>{item}</li>)}</ul>}
export function ResumeButton({label='Download CV',kind='outline'}:{label?:string;kind?:string}) {
  return resumeUrl ? <a className={'button '+kind} href={resumeUrl} download>{label} <ArrowDown size={17}/></a> : <Link className={'button '+kind} to="/resume">Resume <ArrowUpRight size={16}/></Link>
}
export function Socials({compact=false}:{compact?:boolean}) {
  return <div className={compact?'socials compact':'socials'}>
    {[[Mail,'Email','mailto:'+person.email],[Linkedin,'LinkedIn',person.linkedin],[Github,'GitHub',person.github]].map(([Icon,label,href])=>{
      const Symbol=Icon as typeof Mail
      return <a key={String(label)} href={String(href)} aria-label={String(label)} className={compact?'icon-button':'button outline'}><Symbol size={compact?19:22}/>{!compact&&<>{String(label)}<ArrowUpRight size={17}/></>}</a>
    })}
  </div>
}
export function ProjectCard({project,index}:{project:typeof projects[number];index:number}) {
  return <article className={'project-card '+(index===0?'flagship':'')}><Link to={'/projects/'+project.id}>
    <span className="project-index">0{index+1}{index===0?' — FLAGSHIP PROJECT':index===1?' — FEATURED':''}</span>
    <h3>{project.name} <ArrowUpRight size={18}/></h3><p>{project.title}</p>
    {project.id!=='fulvoryn' && <ProjectArt id={project.id}/>}
    <Tags items={project.tags.slice(0,4)}/>
  </Link>
  {project.id==='fulvoryn' && <a className="demo-cover" href={project.demo} target="_blank" rel="noreferrer">
    <img className="flagship-cover" src="/projects/fulvoryn-demo-thumbnail.jpg" alt="Watch the Fulvoryn demo"/>
  </a>}</article>
}
export function PageHeader({label,title,children}:{label:string;title:string;children?:React.ReactNode}) {
  return <header className="page-heading"><Kicker>{label}</Kicker><h1>{title}</h1>{children&&<p className="lede">{children}</p>}</header>
}
