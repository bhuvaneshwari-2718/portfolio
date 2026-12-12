import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, Box, CodeXml, Copy, FileText, Github, Mail, Wrench } from 'lucide-react'
import { career, person, projects, resumeUrl, skillGroups, skillNotes } from './content'
import { Flow, RetriovaFlow } from './diagrams'
import { Guardian } from './playground'
import { Kicker, PageHeader, ProjectCard, ResumeButton, Socials, Tags } from './ui'

export function About() {
  return <><PageHeader label="About me" title="The engineer behind the code.">{person.summary}</PageHeader><section className="split">
    <div><h2>Hi, I’m {person.name}</h2><p>I’m a Java Full Stack Developer based in Chennai. I’m interested in how the interface, service contracts and database design work together to make applications easier to use and maintain.</p><p>At BENX Solutions LLP, I worked on a faculty assessment portal, connecting React interfaces to Flask workflows for timed and supervised assessments.</p><p>In Fulvoryn I worked on allocating orders across warehouses. In Retriova I explored what happens when an API saves an order but the caller never receives the response.</p><Link className="button solid" to="/experience">View my journey <ArrowUpRight size={16}/></Link></div>
    <div className="monogram" aria-hidden="true">BM<span>.</span><CodeXml/></div>
  </section><section className="principles">{[[CodeXml,'Start with the workflow','Understand what users need to do and where the process can fail.'],[Box,'Design across layers','Give the interface, service and persistence layer clear responsibilities.'],[Wrench,'Verify edge cases','Test what happens when requests fail, repeat or arrive out of order.']].map(([Icon,title,copy])=>{const Symbol=Icon as typeof Box;return <article key={String(title)}><Symbol/><h3>{String(title)}</h3><p>{String(copy)}</p></article>})}</section></>
}
export function Skills() {
  const [params,setParams]=useSearchParams()
  const requested=params.get('tech')||'Java'
  const tech=Object.hasOwn(skillNotes,requested)?requested:'Java'
  const evidence=projects.filter(project=>project.tags.includes(tech) || (tech==='Java' && project.tags.includes('Java 21')) || (tech==='Spring Data JPA' && project.id==='retriova') || (tech==='Component-based UI' && project.tags.includes('React.js')) || (tech==='State handling' && project.id==='consequenceai'))
  return <><PageHeader label="Technical ecosystem" title="My tech stack.">Explore how the tools connect across presentation, application and data layers.</PageHeader><section className="skill-layout"><div className="skill-groups">{skillGroups.map(([label,items])=><div key={label}><h2>{label}</h2><div className="pills">{items.map(item=><button key={item} type="button" aria-pressed={tech===item} onClick={()=>setParams({tech:item},{replace:true})}>{item}</button>)}</div></div>)}</div><aside className="evidence" aria-live="polite"><Kicker>Technology detail</Kicker><h2>{tech}</h2><p>{skillNotes[tech]}</p><h3>Related work</h3>{evidence.length ? evidence.map(project=><Link key={project.id} to={'/projects/'+project.id}>{project.name} <ArrowUpRight size={15}/></Link>) : ['Python','Flask'].includes(tech)?<Link to="/experience">BENX Solutions LLP <ArrowUpRight size={15}/></Link>:<p>Project evidence is currently unavailable for this technology.</p>}</aside></section></>
}
export function Projects() {
  const [params,setParams]=useSearchParams()
  const filters=['All','Full Stack','Frontend','AI / ML']
  const filter=filters.find(item=>item===params.get('filter'))||'All'
  return <><PageHeader label="Selected work" title="Projects that solve problems.">Five projects spanning commerce fulfilment, API reliability, AI workflows and responsive interfaces.</PageHeader><div className="pills filters" aria-label="Filter projects">{filters.map(item=><button key={item} aria-pressed={filter===item} onClick={()=>setParams(item==='All'?{}:{filter:item})}>{item}</button>)}</div><div className="project-grid listing">{projects.map((project,index)=>(filter==='All'||filter===project.category)&&<ProjectCard key={project.id} project={project} index={index}/>)}</div></>
}
export function Project() {
  const {id}=useParams()
  const index=projects.findIndex(project=>project.id===id)
  const project=projects[index]
  if(!project)return <NotFound/>
  return <><Link className="text-link" to="/projects">← All projects</Link><PageHeader label={'Case study / 0'+(index+1)} title={project.name}>{project.title}</PageHeader><div className="case-meta"><Tags items={project.tags}/><div className="actions">
        {project.demo && <a className="button solid" href={project.demo} target="_blank" rel="noreferrer">Watch Demo · {id==='fulvoryn'?'60':'27'}s <ArrowUpRight size={16}/></a>}
        <a href={person.github+'/'+project.repo} className="button outline"><Github size={17}/> View on GitHub <ArrowUpRight size={14}/></a></div></div>
    {id==='fulvoryn' && <section className="walkthrough">
      <a href={project.demo} target="_blank" rel="noreferrer">
        <img src="/projects/fulvoryn-demo-thumbnail.jpg" alt="Watch the Fulvoryn walkthrough"/>
      </a>
      <div><Kicker>Order walkthrough / 60 seconds</Kicker>
        <h2>One basket, two warehouses.</h2>
        <p>Follow a sandbox order from checkout to split shipments. See how warehouse staff fulfil each shipment and how the operations team tracks both from the Control Tower.</p>
      </div>
    </section>}
    <section className={'case-gallery '+id} aria-label="Application screenshots">
      {project.screenshots.map(([file,caption],imageIndex)=><figure key={file}>
        <a href={'/projects/'+file+'.webp'} target="_blank" rel="noreferrer" aria-label={'Open full screenshot: '+caption}>
          <img src={'/projects/'+file+'.webp'} alt={caption} loading={imageIndex===0?'eager':'lazy'}/>
        </a>
        <figcaption>{caption}</figcaption>
      </figure>)}
    </section>
    <div className="case-grid"><section><Kicker>Problem statement</Kicker><p>{project.problem}</p></section><section><Kicker>Solution</Kicker><p>{project.solution}</p></section><section className="wide"><Kicker>System architecture</Kicker>{id==='retriova'?<RetriovaFlow/>:<Flow nodes={project.flow} interactive/>}
      {project.architecture?.map(step=><p key={step}>{step}</p>)}</section><section><Kicker>My contributions</Kicker><p>{project.contributions}</p><Kicker>Features & implementation</Kicker><ul>{project.details.map(detail=><li key={detail}>{detail}</li>)}</ul></section><section><Kicker>Engineering decision</Kicker><p>{project.lesson}</p>{project.testing&&<><Kicker>Verification</Kicker><p>{project.testing}</p></>}</section></div>
    {id==='retriova'&&<Link className="button solid" to="/playground">Try the retry simulation <ArrowUpRight size={16}/></Link>}</>
}
export function Experience() {
  return <><PageHeader label="Experience & education" title="My journey.">Internship, degree and professional training.</PageHeader><section className="timeline">{career.map((entry,index)=><details key={entry.label} open={index===0?true:undefined}><summary><Kicker>{entry.label}</Kicker><h2>{entry.title}</h2><span>{entry.place}{entry.dates&&' · '+entry.dates}</span></summary><div><ul>{entry.lines.map(line=><li key={line}>{line}</li>)}</ul>{entry.tags.length>0&&<Tags items={entry.tags}/>}</div></details>)}</section></>
}
export function Playground({reduced,sound}:{reduced:boolean;sound:boolean}) {
  return <><PageHeader label="Engineering playground / client-side simulation" title="API Guardian">Send an order, simulate a lost response and retry the same logical request. Compare how each API mode handles the retry.</PageHeader><Guardian reduced={reduced} sound={sound}/><div className="principles"><article><h3>Unsafe API</h3><p>The server writes a new order on each retry. A lost response can leave the client unaware the first order succeeded.</p></article><article><h3>Protected API</h3><p>The client reuses the same idempotency key. The API associates that key with the first order and returns the existing result on retries.</p></article><article><h3>While experimenting</h3><p>Sending a fresh request creates a new key. Switching modes or resetting clears the counters and event log.</p></article></div></>
}
export function Resume() {
  return <><PageHeader label="Professional record" title="Resume.">{person.role} · {person.location}</PageHeader>
    <section className="split resume-layout"><div><h2>Professional summary</h2><p>{person.summary} I built Fulvoryn and Retriova with REST APIs and Docker, and integrated React with Flask during my internship.</p><ul><li><strong>Full Stack Intern</strong> at BENX Solutions LLP</li><li><strong>B.E. Computer Science and Engineering</strong> at Sathyabama Institute of Science and Technology</li><li>Java 21, Spring Security, TypeScript, MySQL, Redis, Kafka and Flyway</li><li>{career[2].lines.join(' · ')}</li></ul><Socials/>{resumeUrl&&<div className="actions"><ResumeButton label="Download PDF" kind="solid"/><a className="button outline" href={resumeUrl} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight size={16}/></a></div>}</div>
    {resumeUrl?<iframe title="Resume PDF preview" className="resume-frame" src={resumeUrl.split('#',1)[0]+'#toolbar=0&navpanes=0&view=FitH'}/>:<div className="resume-empty"><FileText size={38}/><p>The resume PDF is currently unavailable.</p></div>}</section></>
}
export function Contact() {
  const [status,setStatus]=useState('')
  async function copy() {
    try {await navigator.clipboard.writeText(person.email);setStatus('Email address copied.')} catch {setStatus('Copy is unavailable. You can select the email address above.')}
  }
  return <><PageHeader label="Contact" title="Let’s build something together.">I’m open to full-time opportunities, collaborations and full-stack projects.</PageHeader>
    <div className="split"><div className="contact-info"><a href={'mailto:'+person.email}><Mail size={20}/>{person.email}</a><p>{person.location}</p><button className="button outline" onClick={()=>void copy()}><Copy size={16}/> Copy email</button><p role="status">{status}</p><Socials/></div>
    <form className="contact-form" onSubmit={event=>{event.preventDefault();const data=new FormData(event.currentTarget);const subject=encodeURIComponent('Portfolio inquiry from '+data.get('name'));const body=encodeURIComponent(data.get('message')+'\n\nReply to '+data.get('email'));window.location.href='mailto:'+person.email+'?subject='+subject+'&body='+body}}>
      <label>Name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label>Message<textarea name="message" rows={5} required maxLength={4000}/></label><button className="button solid">Compose email <ArrowUpRight size={17}/></button><small>Opens your email app with the message filled in.</small>
    </form></div></>
}
export function NotFound() {return <><PageHeader label="404" title="Page unavailable."/><Link className="button solid" to="/">Back to home</Link></>}
