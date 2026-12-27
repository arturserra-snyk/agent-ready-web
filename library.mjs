// Fixed public titles and landing pages. No credentials or live search service.
export const resources = [
  ["AI Agent Security: 6 Risks Beyond Traditional Controls", "six-ways-ai-agents-act"],
  ["Secure AI Agent Development: 3 Risk Vectors Cheat Sheet", "three-places-ai-agents-introduce-risk-in-dev"],
  ["Are Your AI Agents Under Control? Cheat Sheet", "are-your-agents-under-control"]
].map(([title, slug]) => ({
  title, url: 'https://snyk.io/lp/' + slug + '/',
  source: 'resource-library', resourceType: 'cheat-sheet'
}))

export function search(input) {
  if (!input || typeof input.query !== 'string' || !input.query.trim())
    return { error: 'Enter a word from the title.' }
  if (input.query.length > 200) return { error: 'Use 200 characters or fewer.' }
  const terms = input.query.toLowerCase().trim().split(/\s+/)
  const results = resources.filter(r => terms.every(word => r.title.toLowerCase().includes(word)))
  return { query: input.query, results }
}

export function register(api, render) {
  const controller = new AbortController()
  const tool = {
    name: 'search_resources',
    description: 'Find public AI cheat sheets by words in the title. Returns titles and URLs.',
    inputSchema: {
      type: 'object', additionalProperties: false, required: ['query'],
      properties: { query: { type: 'string', minLength: 1, maxLength: 200 } }
    },
    execute(input) {
      const result = search(input)
      render(result, 'Page tool')
      return result
    }
  }
  const ready = Promise.resolve().then(() => {
    if (!api?.registerTool || controller.signal.aborted) return false
    return Promise.resolve(api.registerTool(tool, {signal: controller.signal})).then(() => true)
  })
  return { ready, close: () => controller.abort() }
}
