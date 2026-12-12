import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CodeXml, Database, Monitor, ScrollText } from 'lucide-react'

const layers = [
  {label:'Presentation layer', tech:'React · TypeScript', top:'#ffa36d',side:'#ff5722', shade:'#d43b00', mark:'code', skill:'React.js'},
  {label:'Application layer', tech:'Java · Spring Boot · Spring Security', top:'#e2e2dd',side:'#c0c0ba', shade:'#a4a8ad',mark:'gear',skill:'Spring Boot'},
  {label:'Data layer', tech:'MySQL · Redis · Kafka · Flyway', top:'#e4fa86',side:'#d5f34b',shade:'#a9c62d',mark:'db',skill:'MySQL'},
]
export function Architecture() {
  const [active,setActive] = useState('')
  return <figure className="architecture">
    <svg viewBox="0 0 620 352" aria-label="Exploded full-stack architecture">
      <g fill="none" stroke="var(--muted)" strokeWidth="1" strokeDasharray="4 4">
        <path d="M92 35h11m-11 0v11 M606 35h-11m11 0v11 M54 335h11m-11 0v-11 M606 335h-11m11 0v-11" strokeDasharray="none"/><path d="M300 8 443 89v195l-143 63-144-72V89Z M300 8v339 M156 89l144 82 143-82 M156 275l144-76 143 85"/>
      </g>
      {[2,1,0].map(index => {
        const layer=layers[index]
        return <Link key={layer.mark} to={'/skills?tech='+encodeURIComponent(layer.skill)} aria-label={layer.label+' – '+layer.tech} onFocus={()=>setActive(layer.mark)} onBlur={()=>setActive('')} onMouseEnter={()=>setActive(layer.mark)} onMouseLeave={()=>setActive('')}>
          <g className={'diagram-layer '+(active===layer.mark?'highlight':'')} transform={'translate(300 '+(90+83*index)+') scale(1 .90)'} stroke="#20211f" strokeWidth="1.2" strokeLinejoin="round">
            <title>{layer.tech}</title>
            <path d="M-114 4 0 66v19l-114-63Z" fill={layer.side}/><path d="M0 66 114 4v18L0 85Z" fill={layer.shade}/><path d="M-114 4 0-59 114 4 0 66Z" fill={layer.top}/>
            <path d="M-62 4 0-31 62 4 0 39Z" fill="none" opacity={index===0?1:.24}/>
            <g fill="none" strokeWidth="3" strokeLinecap="round">
              {index===0 && <path d="m-9-8-10 10 10 10m18-20 10 10-10 10m-5-23-8 26"/>}
              {index===1 && <><circle cy="4" r="6"/><path d="m-4-13 8 0 1 5 4 2 5-1 4 7-4 3v5l4 3-4 7-5-2-4 2-1 5h-8l-1-5-4-2-5 2-4-7 4-3V3l-4-3 4-7 5 1 4-2Z" strokeWidth="1.6"/></>}
              {index===2 && <><ellipse cy="-3" rx="19" ry="6"/><path d="M-19-3v23c0 8 38 8 38 0V-3M-19 5c0 8 38 8 38 0m-38 8c0 8 38 8 38 0"/></>}
            </g>
          </g>
        </Link>
      })}
      <g className="diagram-annotations" fill="currentColor">
        <path d="M398 94l41-39h25M190 181l-39-19h-13M412 276h30l22-22h19" fill="none" stroke="currentColor"/>
        <circle cx="465" cy="55" r="3"/><circle cx="148" cy="162" r="3"/><circle cx="483" cy="254" r="3"/>
        <text x="476" y="59">PRESENTATION LAYER</text><text className="diagram-sub" x="476" y="76">React · TypeScript</text>
        <text x="10" y="166">APPLICATION LAYER</text><text className="diagram-sub" x="10" y="184">Java · Spring Boot</text><text className="diagram-sub" x="10" y="199">Spring Security</text>
        <text x="492" y="259">DATA LAYER</text><text className="diagram-sub" x="492" y="277">MySQL · Redis</text><text className="diagram-sub" x="492" y="292">Kafka · Flyway</text>
      </g>
    </svg>
    <div className="mobile-diagram-links" aria-label="Architecture layers">{layers.map(layer=><Link key={layer.mark} to={'/skills?tech='+encodeURIComponent(layer.skill)}><strong>{layer.label}</strong><span>{layer.tech}</span></Link>)}</div>
    <figcaption aria-live="polite">{layers.find(layer=>layer.mark===active)?.tech || 'FIG. 001 — FULL-STACK APPLICATION ARCHITECTURE'}</figcaption>
  </figure>
}
const block = 'M0 14 28 0 56 14 28 28Z'
export function ProjectArt({id}:{id:string}) {
  return <svg viewBox="0 0 250 110" className="project-art" aria-hidden="true">
    {id==='retriova' && <>
      <path d="M5 78 129 17l116 59-112 31Z M34 65l124 39M66 49l125 46M98 33l125 50M44 94 171 32M78 104 205 49M112 109 223 59" fill="none" stroke="#777" strokeWidth=".7"/>
      {[[34,52,0],[93,64,0],[137,52,0],[156,27,0],[104,22,1],[69,44,0],[104,66,0]].map(([x,y,orange],i)=><g key={i} transform={'translate('+x+' '+y+')'} stroke="#252623" strokeWidth=".8"><path d={block} fill={orange?'#ff7529':'#f5f5f0'}/><path d="M0 14 28 28v17L0 31Z" fill={orange?'#ff5722':'#b8b9b2'}/><path d="M28 28 56 14v17L28 45Z" fill={orange?'#a83408':'#858782'}/></g>)}
    </>}
    {id==='ai-rep' && [34,22,10].map((y,i)=><g key={y} transform={'translate(66 '+y+') skewX(-48)'}><rect width="155" height="61" rx="7" fill={i%2?'#c9cac5':'#f5f5f0'} stroke="#30312d"/>{i===2&&<path d="M15 14h61v5H15zm0 12h46v5H15zm0 12h55v5H15zm79-23h37v33H94z" fill="#ff5722"/>}</g>)}
    {id==='anantivo-studio' && [0,1,2].map(i=><g key={i} transform={'translate('+(91-i*26)+' '+(13+i*13)+') skewY(-8)'}><rect width="116" height="62" rx="3" fill="#e4e4df" stroke="#373833"/><path d="M8 8h100v7H8zm0 18h41v3H8zm0 9h33v3H8zm0 9h43v3H8zm63-15h27v3H71zm0 7h27v3H71z" fill="#a4a8ad"/></g>)}
    {id==='consequenceai' && [0,1,2,3].map(i=><g key={i} transform={'translate('+(21+i*36)+' '+(69-i*15)+')'} stroke="#20211f" strokeWidth=".8"><path d="m0 8 69-22 30 13-70 22Z" fill={i===3?'#ff8b59':'#f5f5f0'}/><path d="m0 8 29 13v15L0 23Z" fill={i===3?'#ff5722':'#c3c4be'}/><path d="m29 21 70-22v15L29 36Z" fill="#e2e3dd"/></g>)}
  </svg>
}
const flowIcons = [Monitor, CodeXml, Database, ScrollText]
export function Flow({nodes,interactive=false}:{nodes:string[];interactive?:boolean}) {
  const [selected,setSelected]=useState(0)
  return <div className="flow">{nodes.map((node,index)=>{
    const Icon=flowIcons[index%flowIcons.length]
    return <div className="flow-item" key={node}>
      {index>0 && <ArrowRight size={19} className="flow-arrow" aria-hidden="true"/>}
      {interactive ? <button className="flow-node" aria-pressed={selected===index} onClick={()=>setSelected(index)}><Icon/><strong>{node}</strong></button> : <div className="flow-node"><Icon/><strong>{node}</strong></div>}
    </div>
  })}{interactive && <p className="flow-caption" aria-live="polite">Stage {selected+1} of {nodes.length} · {nodes[selected]}</p>}</div>
}

const retriovaStages = [
  {title:'React frontend',detail:'The interface configures and starts failure and recovery experiments on approved local applications.',icon:Monitor},
  {title:'Spring Boot REST API',detail:'The API receives the request and compares unsafe and idempotent retry behavior.',icon:CodeXml},
  {title:'MySQL orders',detail:'Relational persistence associates an idempotency key with one logical order.',icon:Database},
  {title:'MongoDB events',detail:'The event timeline records what happened during the retry experiment.',icon:ScrollText},
]
export function RetriovaFlow() {
  const [selected,setSelected]=useState(0)
  return <div className="retriova-flow">
    <div className="retriova-nodes">{retriovaStages.map(({title,icon:Icon},index)=><button key={title} type="button" className="flow-node" aria-pressed={selected===index} onClick={()=>setSelected(index)}><Icon/>{title}</button>)}
      <ArrowRight className="retriova-first" size={20} aria-hidden="true"/>
      <svg viewBox="0 0 40 90" className="retriova-branch" aria-hidden="true"><path d="M1 45h16V23h20m-20 22v22h20m-5-49 5 5-5 5m0 34 5 5-5 5" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
    </div>
    <p className="flow-caption" aria-live="polite">{retriovaStages[selected].detail}</p>
  </div>
}
