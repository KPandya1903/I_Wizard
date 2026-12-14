const API_URL = 'https://api.featherless.ai/v1/chat/completions'
// Hackathon build: the Featherless key was a VITE_ env var baked into the public bundle.
// Disabled so no key ships to the browser. Re-enable only behind a server-side proxy.
const API_KEY = undefined
export const CHAT_ENABLED = Boolean(API_KEY)
const MODEL = 'meta-llama/Meta-Llama-3.1-8B-Instruct'

export async function chat(messages) {
  if (!CHAT_ENABLED) throw new Error('NPC chat is offline in this build')
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({ model: MODEL, messages }),
  })
  if (!res.ok) {
    throw new Error(`Featherless API error: ${res.status}`)
  }
  const data = await res.json()
  return data.choices[0].message.content
}
