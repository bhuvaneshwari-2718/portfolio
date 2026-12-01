import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Edges, Html, Line, OrbitControls } from '@react-three/drei'
import { useEffect, useRef, type RefObject } from 'react'
import { Vector3, type Group } from 'three'

const positions = [[-3.35,0,-.65],[2.55,.12,-1.75],[-1.85,.05,2.35],[1.65,.05,2.5]] as const
const palette = ['#d5f34b','#a4a8ad','#ff5722']
function Structure({active,onSelect,reduced,markers}:{active:number;onSelect:(index:number)=>void;reduced:boolean;markers:RefObject<HTMLDivElement>}) {
  const group=useRef<Group>(null)
  useFrame(({clock})=>{if(group.current)group.current.position.y=reduced?0:Math.sin(clock.elapsedTime*1.2)*.07})
  return <>
    <gridHelper args={[13,26,'#565854','#30322e']} position={[0,-.43,0]}/>
    <group ref={group}>
      {[0,1,2].map(index=><mesh key={index} position={[0,index*.72,0]}>
        <boxGeometry args={[2.7-index*.43,.28,2.7-index*.43]}/><meshStandardMaterial color={['#d5f34b','#353936','#ff5722'][index]} metalness={.42} roughness={.39}/>
        <Edges color={['#eaff97','#979e95','#ffaf74'][index]}/>
        <mesh position={[0,.15,0]}>
          <boxGeometry args={[2.35-index*.43,.017,2.35-index*.43]}/><meshStandardMaterial color={palette[index]} metalness={.55} roughness={.45}/><Edges color="#dedfd2"/>
        </mesh>
      </mesh>)}
      {[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z],index)=><Line key={index} points={[[x*1.37,.18,z*1.37],[x*1.16,.73,z*1.16],[x*.95,1.46,z*.95],[x*.67,2.28,z*.67]]} color="#73776b" dashed dashSize={.07} gapSize={.05}/>)}
      <mesh position={[0,1.07,0]}><boxGeometry args={[2.85,2.55,2.85]}/><meshBasicMaterial transparent opacity={0} depthWrite={false}/><Edges color="#50554b"/></mesh>
      <mesh position={[0,2.04,0]}><boxGeometry args={[.65,.65,.65]}/><meshStandardMaterial color="#ff792b" emissive="#a03108" emissiveIntensity={.4}/><Edges color="#ffd5a8"/></mesh>
    </group>
    {positions.map(([x,y,z],index)=><group key={index} position={[x,y,z]}>
      <Line points={[[0,-.2,0],[-x*.5,-.2,0],[-x*.5,-.2,-z],[-x,-.2,-z]]} color={index===active?'#d5f34b':'#81877a'} lineWidth={index===active?2:1} dashed dashSize={.13} gapSize={.07}/>
      <mesh onClick={event=>{event.stopPropagation();onSelect(index)}} onPointerOver={event=>{event.stopPropagation();document.body.style.cursor='pointer'}} onPointerOut={()=>{document.body.style.cursor=''}}>
        <boxGeometry args={[.96,.52,.96]}/><meshStandardMaterial color={index===active?'#d5f34b':'#383b36'} emissive={index===active?'#556514':'#000000'}/><Edges color={index===active?'#efffa9':'#90948d'}/>
      </mesh>
      <Html portal={markers} center position={[0,.35,0]} pointerEvents="none" zIndexRange={[2,0]}><span className="core-marker" data-active={index===active}>0{index+1}</span></Html>
    </group>)}
  </>
}
function CameraControls({zoom,rotation,reduced}:{zoom:number;rotation:number;reduced:boolean}) {
  const {camera}=useThree()
  const target=useRef<Vector3|null>(null)
  const previous=useRef({zoom,rotation})
  useEffect(()=>{
    const last=previous.current
    if(last.zoom===zoom && last.rotation===rotation)return
    target.current=camera.position.clone().multiplyScalar(last.zoom/zoom)
      .applyAxisAngle(new Vector3(0,1,0), rotation===last.rotation ? 0 : Math.PI/8)
    previous.current={zoom,rotation}
  },[camera,zoom,rotation])
  useFrame((_,delta)=>{
    if(!target.current)return
    camera.position.lerp(target.current,reduced?1:1-Math.exp(-9*delta))
    if(camera.position.distanceToSquared(target.current)<.001)target.current=null
  })
  return <OrbitControls enablePan={false} enableZoom={true} enableDamping={!reduced} minDistance={4} maxDistance={15} maxPolarAngle={Math.PI/2.1} onStart={()=>{target.current=null}}/>
}
export default function CoreScene({active,onSelect,reduced,zoom,rotation}:{active:number;onSelect:(index:number)=>void;reduced:boolean;zoom:number;rotation:number}) {
  const markers=useRef<HTMLDivElement>(null!)
  return <div className="core-canvas"><div ref={markers} aria-hidden="true" className="core-markers"/><Canvas dpr={[1,1.5]} camera={{position:[6,5.5,8],fov:40}} fallback={null} aria-hidden="true">
    <ambientLight intensity={1.35}/><directionalLight position={[4,8,4]} intensity={2.2}/><pointLight position={[-2,2,-3]} color="#d5f34b" intensity={12}/>
    <Structure markers={markers} active={active} onSelect={onSelect} reduced={reduced}/><CameraControls reduced={reduced} zoom={zoom} rotation={rotation}/>
  </Canvas></div>
}
