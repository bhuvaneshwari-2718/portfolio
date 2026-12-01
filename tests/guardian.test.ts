import { describe, expect, it } from 'vitest'
import { guardian, initialGuardian, type GuardianMode } from '../src/guardian'
const send = { type: 'send', loseResponse: false } as const
const retry = { type: 'retry', loseResponse: false } as const

describe('API Guardian simulation', () => {
  it('ignores a retry before the first request', () => {
    const initial = initialGuardian()
    expect(guardian(initial, retry)).toBe(initial)
  })
  it.each([['unsafe', 2, 1], ['protected', 1, 0]] as const)('keeps correct counts after retry in %s mode', (mode, orders, duplicates) => {
    const loss = guardian(initialGuardian(mode), {...send, loseResponse:true})
    const result = guardian(loss, retry)
    expect(result).toMatchObject({requests:2,orders,duplicates, lastKey:1,nextKey:2})
    expect(loss.logs[0]).toContain('Response lost')
    expect(result.logs[1]).toContain(mode === 'unsafe' ? 'duplicate' : 'Existing order ORD-1001')
  })
  it.each<GuardianMode>(['protected','unsafe'])('assigns fresh keys and orders when sending in %s mode', mode => {
    const result = guardian(guardian(initialGuardian(mode), send), send)
    expect(result).toMatchObject({requests:2,orders:2,duplicates:0,lastKey:2,seen:{1:1,2:2}})
  })
  it('counts repeated retries and returns the original order every time', () => {
    const result = [send,retry,retry,retry].reduce(guardian,initialGuardian())
    expect(result).toMatchObject({requests:4,orders:1,duplicates:0})
    expect(result.logs.slice(1).every(log => log.includes('ORD-1001'))).toBe(true)
  })
  it('resets requests and preserves the selected mode, or starts fresh in another mode', () => {
    const called=guardian(initialGuardian('unsafe'),send)
    expect(guardian(called,{type:'reset'})).toEqual(initialGuardian('unsafe'))
    expect(guardian(called,{type:'mode',mode:'protected'})).toEqual(initialGuardian('protected'))
  })
})
