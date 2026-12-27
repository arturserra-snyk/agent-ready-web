import {search, register} from './library.mjs'
const $ = id => document.getElementById(id)
let session
let active = 'off'
let query = 'AI'
function show(data, path) {
  $('path').textContent = path
  $('payload').textContent = JSON.stringify(data, null, 2)
  $('results').replaceChildren()
  for (const item of data.results ?? []) {
    const link = document.createElement('a')
    link.href = item.url
    link.textContent = item.title
    link.target = '_blank'
    link.rel = 'noopener'
    const row = document.createElement('li')
    row.append(link)
    $('results').append(row)
  }
}
function mount(mode) {
  session?.close()
  session = null
  active = mode
  query = $('query')?.value ?? query
  $('mount').replaceChildren()
  for (const btn of document.querySelectorAll('[data-mode]'))
    btn.setAttribute('aria-pressed', btn.dataset.mode === mode)
  $('leave').textContent = mode === 'away' ? 'Return to library' : 'Leave library'
  if (mode === 'away') {
    show({}, 'View closed')
    $('state').textContent = 'Form removed. The JavaScript registration has been aborted.'
    return
  }
  const form = document.createElement('form')
  form.innerHTML = '<label for="query">Words in the title</label><input id="query" name="query" required maxlength="200"><button>Search</button>'
  if (mode === 'html') {
    form.setAttribute('toolname', 'find_guides_form')
    form.setAttribute('tooldescription', 'Find saved cheat sheets by title words.')
    form.setAttribute('toolautosubmit', '')
  }
  form.addEventListener('submit', event => {
    event.preventDefault()
    const result = search({query: $('query').value})
    show(result, 'Form submission')
    if (typeof event.respondWith === 'function')
      event.respondWith(Promise.resolve(JSON.stringify(result)))
  })
  $('mount').append(form)
  $('query').value = query
  show(search({query}), 'Local preview')
  $('state').textContent = mode === 'html'
    ? 'Form annotations added. Check discovery in your browser agent.'
    : 'UI only. Try “Under Control” or “6 Risks”.'
  if (mode !== 'js') return
  const current = register(window.toolManager ?? document.modelContext, show)
  session = current
  $('state').textContent = 'Registering…'
  current.ready.then(ok => {
    if (session === current) $('state').textContent = ok
      ? 'Registered search_resources. Ask a browser agent to search for “Under Control”.'
      : 'WebMCP unavailable. The form still works.'
  }).catch(() => {
    if (session === current) $('state').textContent = 'Registration failed. Use the form.'
  })
}
for (const btn of document.querySelectorAll('[data-mode]')) btn.onclick = () => mount(btn.dataset.mode)
$('leave').onclick = () => mount(active === 'away' ? 'off' : 'away')
window.addEventListener('pagehide', () => session?.close())
window.addEventListener('pageshow', event => { if (event.persisted) mount(active) })
mount('off')
