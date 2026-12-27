import OpenAI from 'openai'
import { openaiBase } from './openai'

export function greenpt(env: Record<string, string>) {
  const models = env.GREENPT_MODELS ?? 'glm-5.3-flash,deepseek-v4.1-flash-1214'
  const r = openaiBase({
    createClient: () =>
      new OpenAI({
        apiKey: env.GREENPT_API_KEY,
        baseURL: 'https://api.greenpt.ai/v1',
      }),
    pre: (req) => ({ ...req, model: req.model.replace(/^greenpt\//, '') }),
  })
  r.name = 'greenpt'
  r.requiredEnv = ['GREENPT_API_KEY']
  r.supportModels = models
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean)
    .map((id) => `greenpt/${id}`)
  return r
}
