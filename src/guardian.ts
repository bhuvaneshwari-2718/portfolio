export type GuardianMode = 'unsafe' | 'protected'
export type GuardianState = {mode:GuardianMode; requests:number; orders:number; duplicates:number; nextKey:number; lastKey:number; seen:Record<number,number>; logs:string[]}
export type GuardianAction = {type:'reset'} | {type:'mode'; mode:GuardianMode} | {type:'send' | 'retry'; loseResponse:boolean}
export function initialGuardian(mode:GuardianMode = 'protected'):GuardianState {
  return {mode,requests:0,orders:0,duplicates:0,nextKey:1,lastKey:0,seen:{},logs:[]}
}
export function guardian(state:GuardianState, action:GuardianAction):GuardianState {
  if (action.type === 'reset') return initialGuardian(state.mode)
  if (action.type === 'mode') return initialGuardian(action.mode)
  if (action.type === 'retry' && !state.lastKey) return state
  const key = action.type === 'send' ? state.nextKey : state.lastKey
  const existing = state.seen[key]
  const reused = Boolean(existing && state.mode === 'protected')
  const requests = state.requests + 1
  const orders = state.orders + Number(!reused)
  const log = reused ? `Existing order ORD-${1000 + existing} returned.` : `Order ORD-${1000 + orders} created${existing ? ' again for the same key (duplicate)' : ''}.`
  return {...state,requests,orders,duplicates:state.duplicates + Number(Boolean(existing) && !reused),
    nextKey: state.nextKey + Number(action.type === 'send'),lastKey:key,seen:{...state.seen,[key]:existing || orders},
    logs:[...state.logs,`[${requests}] order-key-${key} → ${log}${action.loseResponse ? ' Response lost.' : ''}`]}
}
