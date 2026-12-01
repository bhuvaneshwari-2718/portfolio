import { ArrowDownRight, ArrowUpRight, Box, BriefcaseBusiness, CodeXml, Database, FileText, GraduationCap, Layers3, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { person,projects } from './content'
import { Architecture, Flow } from './diagrams'
import { Guardian } from './playground'
import { Kicker, ProjectCard, ResumeButton, Socials } from './ui'
export default function Home({setMode,reduced,sound}:{setMode:(mode:'recruiter'|'explore')=>void;reduced:boolean;sound:boolean}) {
  const overview = [
    {icon:CodeXml,title:'Languages',desc:'Java, JavaScript, SQL'},
    {icon:Box,title:'Frameworks',desc:'Spring Boot, React'},
    {icon:Database,title:'Databases',desc:'MySQL, MongoDB'},
    {icon:Wrench,title:'Tools',desc:'Git, Docker, Maven'},
    {icon:Layers3,title:'Web',desc:'HTML, CSS, Tailwind CSS'},
  ]
  return <>
    <section className="hero ruled" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="availability"><span/>AVAILABLE FOR FULL-STACK OPPORTUNITIES <b>—</b> CHENNAI, INDIA</p>
        <h1 id="hero-title">Engineering<br/>beyond the<br/><em>interface.</em></h1>
        <div className="hero-dash"/>
        <h2>{person.name}</h2>
        <p className="hero-role">{person.role}</p>
        <p className="hero-summary">{person.summary}</p>
        <div className="actions hero-actions"><Link className="button solid" to="/projects">Selected Work <ArrowUpRight size={17}/></Link><ResumeButton/><Socials compact/></div>
        <p className="techline">JAVA / SPRING BOOT / REACT / MYSQL / MONGODB</p>
      </div>
      <Architecture/>
    </section>
    <section className="mode-row ruled" aria-label="Choose your experience">
      <div className="section-note"><Kicker>Choose your experience</Kicker><p>Scan my experience, projects and skills, or explore how the systems fit together.</p></div>
      <article className="mode-card"><span>MODE — 01</span><div><Layers3/><div><h2>Recruiter Mode</h2><p>A concise view of my work, technical skills and experience.</p><Link className="button solid" to="/about">View professional profile <ArrowUpRight size={16}/></Link></div></div></article>
      <article className="mode-card explore-card"><span>MODE — 02</span><div><Box/><div><h2>Explore Mode</h2><p>An interactive engineering environment with systems and playable experiments.</p><button className="button lime" onClick={()=>setMode('explore')}>Enter the experience <ArrowUpRight size={16}/></button></div></div></article>
    </section>
    <section className="selected ruled" aria-labelledby="work-title">
      <div className="section-top"><Kicker>Selected Work / 01 — 04</Kicker><Link className="section-link" to="/projects"><ArrowDownRight size={16}/> Engineering projects</Link></div>
      <h2 id="work-title">Built with purpose.</h2>
      <div className="project-grid">{projects.map((project,index)=><ProjectCard key={project.id} project={project} index={index}/>)}</div>
    </section>
    <section className="strip ruled" aria-label="Skills overview">
      <div className="section-note"><Kicker>Skills overview</Kicker><p>A practical toolkit for designing, building and deploying full-stack applications.</p></div>
      <div className="skill-overview">{overview.map(({icon:Icon,title,desc})=><Link to="/skills" key={title}><Icon/><strong>{title}</strong><span>{desc}</span></Link>)}</div>
    </section>
    <section className="strip ruled" aria-label="System architecture"><div className="section-note"><Kicker>System architecture</Kicker><p>How a request travels through the interface, backend and data layers.</p></div><Flow nodes={['Client (React)','Spring Boot API','MySQL / MongoDB','Event Logs']}/></section>
    <section className="strip ruled" aria-label="Engineering playground">
      <div className="section-note"><Kicker>Engineering playground</Kicker><h2>API Guardian</h2><p>Simulate API retries and see how idempotency prevents duplicate orders.</p><Link className="button outline" to="/playground" aria-label="Open API Guardian"><CodeXml size={18}/></Link></div>
      <Guardian compact reduced={reduced} sound={sound}/>
    </section>
    <section className="credentials ruled" aria-label="Experience, education and resume">
      <article><BriefcaseBusiness/><div><Kicker>Experience</Kicker><h3>BENX Solutions LLP</h3><p>Full Stack Intern<br/>May 2025 – Sep 2025</p><Link to="/experience">View experience <ArrowUpRight size={13}/></Link></div></article>
      <article><GraduationCap/><div><Kicker>Education</Kicker><h3>B.E. Computer Science and Engineering</h3><p>Sathyabama Institute of Science and Technology<br/>2022 – 2026</p><mark>CGPA: 7.3 / 10</mark></div></article>
      <article><FileText/><div><Kicker>Resume</Kicker><p>My technical skills, internship and education.</p><Link to="/resume" className="button outline">View Resume <ArrowUpRight size={15}/></Link></div></article>
    </section>
    <section className="home-contact ruled"><div><Kicker>Contact</Kicker><h2>Let’s build<br/>something together.</h2><p>Open to full-time opportunities and collaborations.</p></div><Socials/></section>
  </>
}
