import { useEffect, useState } from 'react'
export type Mode = 'recruiter' | 'explore'
export type Preferences = {mode:Mode;reduced:boolean;sound:boolean}
export function defaults():Preferences {
  return {mode:'recruiter',reduced:window.matchMedia('(prefers-reduced-motion: reduce)').matches,sound:false}
}
export function usePreferences() {
  const [preferences,setPreferences] = useState<Preferences>(()=>{
    const initial=defaults()
    try {
      const stored=JSON.parse(localStorage.getItem('bm-preferences')||'null') as Partial<Preferences>|null
      return {mode:stored?.mode==='explore'?'explore':'recruiter', reduced:typeof stored?.reduced==='boolean'?stored.reduced:initial.reduced,sound:stored?.sound===true}
    } catch {return initial}
  })
  useEffect(()=>{try{localStorage.setItem('bm-preferences',JSON.stringify(preferences))}catch{/* storage can be unavailable */}},[preferences])
  return [preferences,setPreferences] as const
}
