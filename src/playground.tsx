import {useReducer,useState} from 'react'
import { CodeXml, Database, Monitor, RotateCcw, Send, ShieldCheck, Zap } from 'lucide-react'
import {motion} from 'motion/react'
import {guardian,initialGuardian} from './guardian'
export function Guardian({compact=false,reduced=false,sound=false}:{compact?:boolean;reduced?:boolean;sound?:boolean}) {
  const [state,dispatch]=useReducer(guardian,undefined,()=>initialGuardian())
  const [loss,setLoss]=useState(false)
  function request(type:'send'|'retry') {
    dispatch({type,loseResponse:loss})
    if (sound && window.AudioContext) {
      const audio=new AudioContext()
      const tone=audio.createOscillator()
      const gain=audio.createGain()
      gain.gain.value=.025
      tone.frequency.value=520
      tone.connect(gain).connect(audio.destination)
      tone.start()
      tone.stop(audio.currentTime+.08)
      tone.onended=()=>{void audio.close()}
    }
  }
  return <div className="guardian">
    <div className="guardian-main">
      <div className="guardian-modes" aria-label="Simulation mode">
        <button aria-pressed={state.mode==='unsafe'} onClick={()=>dispatch({type:'mode',mode:'unsafe'})}><Zap size={17}/> Unsafe API</button>
        <button aria-pressed={state.mode==='protected'} onClick={()=>dispatch({type:'mode',mode:'protected'})}><ShieldCheck size={17}/> Protected API</button>
      </div>
      <motion.div key={state.requests} className="guardian-flow" initial={state.requests && !reduced?{opacity:.5,y:3}:false} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.28}}>
        {state.requests>0&&!reduced&&<motion.i className="request-pulse" aria-hidden="true" initial={{left:"8%",opacity:0}} animate={{left:"89%",opacity:[0,1,1,0]}} transition={{duration:.65,ease:"easeInOut"}}/>}
        <div><Monitor/><strong>CLIENT</strong><small>Order request</small></div><span>→</span>
        <div className="api-node"><CodeXml/><strong>JAVA API</strong><small>{state.mode==='protected'?'Idempotent':'Unprotected'}</small></div><span>→</span>
        <div><Database/><strong>MYSQL</strong><small>Orders</small></div>
      </motion.div>
      <div className="logs" role="log" aria-label="API event logs">{state.logs.length ? state.logs.slice(compact?-2:-8).map(log=><div key={log}>› {log}</div>):'› Awaiting request…'}</div>
    </div>
    <div className="guardian-controls">
      <div className="counters" aria-live="polite"><div>Requests<strong>{state.requests}</strong></div><div>Orders<strong>{state.orders}</strong></div><div>Duplicates<strong>{state.duplicates}</strong></div></div>
      <div className="actions"><button className="button orange" onClick={()=>request('send')}>Send Request <Send size={14}/></button><button className="button outline" disabled={!state.lastKey} onClick={()=>request('retry')}>Retry Request <RotateCcw size={14}/></button><button className="button outline" onClick={()=>{dispatch({type:'reset'});setLoss(false)}}>Reset <RotateCcw size={14}/></button></div>
      {!compact && <label className="check"><input type="checkbox" checked={loss} onChange={e=>setLoss(e.target.checked)}/> Simulate response loss</label>}
    </div>
  </div>
}
