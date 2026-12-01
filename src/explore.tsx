import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Box, Braces, GitBranch, Minus, Plus, RotateCcw, Zap } from 'lucide-react'
import { modules } from './content'
import { Kicker } from './ui'
const CoreScene=lazy(()=>import('./core-scene'))
const icons=[Braces,Box,GitBranch,Zap]
class SceneBoundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?this.props.fallback:this.props.children}
}
function CoreFallback({active,select,zoom,rotation}:{active:number;select:(index:number)=>void;zoom:number;rotation:number}) {
  const points=[[106,174],[501,179],[119,340],[490,343]]
  return <svg className="core-fallback" viewBox="0 0 600 475" aria-label="Interactive isometric engineering core">
    <g transform={`translate(300 240) scale(${zoom}) rotate(${rotation*6}) translate(-300 -240)`}>
      <g stroke="#697065" fill="none" strokeWidth=".9"><path d="M36 266 298 119l266 150-266 152ZM82 240l263 153M123 215l266 154M169 190l265 154M217 164l264 151M261 142l264 148M77 289l262-149M122 316l264-149M167 343l263-151M216 369l264-153M261 394l264-151"/><path d="M106 174 300 261 501 179M119 340l181-79 190 82" stroke="#d5f34b" strokeDasharray="6 5"/></g>
      {[2,1,0].map(index=><g key={index} transform={`translate(300 ${125+index*76})`} stroke={['#ff9c71','#a4a8ad','#d5f34b'][index]}>
        <path d="m-105 5 105-58 105 58-105 58Z" fill={['#863713','#313633','#535d24'][index]}/><path d="M-105 5 0 63v22l-105-58ZM0 63l105-58v22L0 85Z" fill={['#47230f','#1b201d','#353c19'][index]}/><path d="M-78 5 0-36 78 5 0 47Z" fill="none"/>
      </g>)}
      {points.map(([x,y],index)=><g key={index} transform={`translate(${x} ${y})`} data-active={active===index} className="svg-module" onClick={()=>select(index)}><path d="m-30 0 30-17L30 0 0 17Z M-30 0 0 17v18l-30-18ZM0 17 30 0v17L0 35Z"/><text textAnchor="middle" y="5">0{index+1}</text></g>)}
    </g>
  </svg>
}
export default function Explore({reduced,setMode}:{reduced:boolean;setMode:(mode:'recruiter'|'explore')=>void}) {
  const [active,select]=useState(0)
  const [zoom,setZoom]=useState(1)
  const [rotation,setRotation]=useState(0)
  const [supports3d,setSupports3d]=useState(false)
  useEffect(()=>{
    if(reduced || window.matchMedia('(max-width: 700px)').matches)return
    const gl=document.createElement('canvas').getContext('webgl2')
    if(gl){gl.getExtension('WEBGL_lose_context')?.loseContext();setSupports3d(true)}
  },[reduced])
  const fallback=<CoreFallback active={active} select={select} zoom={zoom} rotation={rotation}/>
  const selected=modules[active]
  return <section className="explore-hero">
    <div className="explore-intro"><Kicker>Explore mode</Kicker><h1>Step into my engineering <em>world.</em></h1><p>Explore the technologies, projects and decisions behind my work.</p>
      <div className="module-list" aria-label="Engineering destinations">{modules.map((module,index)=>{const Icon=icons[index];return <button key={module.title} aria-pressed={active===index} onClick={()=>select(index)}><Icon size={18}/><span>0{index+1}</span>{module.title}</button>})}</div>
      <button className="button outline" onClick={()=>setMode('recruiter')}>Recruiter Mode <ArrowUpRight size={15}/></button>
    </div>
    <div className="core-zone"><div className="scene">
      {supports3d&&!reduced?<SceneBoundary fallback={fallback}><Suspense fallback={fallback}><CoreScene active={active} onSelect={select} reduced={reduced} zoom={zoom} rotation={rotation}/></Suspense></SceneBoundary>:fallback}
      <div className="scene-controls" aria-label="View controls"><button className="icon-button" aria-label="Zoom out" disabled={zoom<=.7} onClick={()=>setZoom(value=>Math.max(.7,value-.15))}><Minus size={17}/></button><button className="icon-button" aria-label="Zoom in" disabled={zoom>=1.6} onClick={()=>setZoom(value=>Math.min(1.6,value+.15))}><Plus size={17}/></button><button className="icon-button" aria-label="Rotate core" onClick={()=>setRotation(value=>(value+1)%16)}><RotateCcw size={16}/></button></div>
    </div><article className="module-detail" aria-live="polite"><div><Kicker>Module 0{active+1}</Kicker><h2>{selected.title}</h2><p>{selected.description}</p></div><Link className="button lime" to={selected.path}>Open module <ArrowUpRight size={17}/></Link></article></div>
  </section>
}
