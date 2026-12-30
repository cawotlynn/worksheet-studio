import { afterEach, expect, it, vi } from 'vitest'
import { requestWorksheet } from '../src/lib/api'
import { DEFAULT_REQUEST } from '../src/lib/presets'

afterEach(() => vi.unstubAllGlobals())

const failWith = (response: Response) => {
  vi.stubGlobal('fetch', async () => response)
  return requestWorksheet(DEFAULT_REQUEST, false, new AbortController().signal)
}

it('explains the visitor limit when the firewall blocks a request', async () => {
  await expect(failWith(new Response('Too Many Requests', { status: 429 }))).rejects.toThrow(/wait about 10 minutes/)
  const json = Response.json(
    { error: { code: '429', message: 'Too Many Requests' } },
    { status: 429, headers: { 'x-vercel-mitigated': 'deny' } },
  )
  await expect(failWith(json)).rejects.toThrow(/wait about 10 minutes/)
})

it('keeps the messages sent by our own API', async () => {
  const own = Response.json({ error: { code: 'rate_limited', message: 'Wait a minute.' } }, { status: 429 })
  await expect(failWith(own)).rejects.toThrow('Wait a minute.')
  await expect(failWith(new Response('', { status: 500 }))).rejects.toThrow(/could not be created/)
})
