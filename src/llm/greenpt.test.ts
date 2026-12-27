import { afterEach, expect, it, vi } from 'vitest'
import { greenpt } from './greenpt'

afterEach(() => {
  vi.unstubAllGlobals()
})

it('namespaces the configured GreenPT models', () => {
  const client = greenpt({ GREENPT_MODELS: 'glm-5.4, kimi-k3.1-pro, ' })
  expect(client.requiredEnv).toEqual(['GREENPT_API_KEY'])
  expect(client.supportModels).toEqual(['greenpt/glm-5.4', 'greenpt/kimi-k3.1-pro'])
})

it('passes the original model ID and bearer key to GreenPT without mutating the request', async () => {
  const fetch = vi.fn(async (_url: string, _init: RequestInit) => Response.json({ choices: [] }))
  vi.stubGlobal('fetch', fetch)
  const client = greenpt({ GREENPT_API_KEY: 'test' })
  const req = { model: 'greenpt/glm-5.3-flash', messages: [] }
  expect(client.supportModels).toContain(req.model)
  await client.invoke(req)
  const [url, init] = fetch.mock.calls[0]
  expect(url.toString()).toBe('https://api.greenpt.ai/v1/chat/completions')
  expect(new Headers(init.headers).get('authorization')).toBe('Bearer test')
  expect(JSON.parse(String(init.body))).toMatchObject({ model: 'glm-5.3-flash', stream: false })
  expect(req.model).toBe('greenpt/glm-5.3-flash')
})
