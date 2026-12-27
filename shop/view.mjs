import {inventory, search, preview} from './catalog.mjs'
const $ = selector => document.querySelector(selector)
const form = $('form'), cards = $('#cards'), modal = $('dialog')
const solution = new URLSearchParams(location.search).has('solution')
const link = solution ? 1 : 0
document.querySelectorAll('nav a')[link].setAttribute('aria-current','page')
const cart = []
let pending, view

function keyboard(item) {
  const board = document.createElement('div')
  board.className = 'board ' + item.id
  board.setAttribute('aria-hidden','true')
  for (const count of [14,14,13,12,8]) {
    const row = document.createElement('div')
    for(let i=0;i<count;i++) row.append(document.createElement('i'))
    board.append(row)
  }
  return board
}
function show(result, input) {
  if (modal.open) modal.close()
  pending = null
  const items = result.results ?? []
  if (input && !result.error) {
    form.elements.switchType.value = input.switchType
    form.elements.maxUsd.value = input.maxUsd
  }
  $('#status').textContent = result.error ?? (items.length ? items.length+' matching · Prices in USD' : 'No matches. Try a higher price.')
  cards.replaceChildren()
  for (const item of items) {
    const card = document.createElement('article')
    card.innerHTML = '<div class="art"></div><h2></h2><p></p><button>Review</button>'
    card.firstChild.append(keyboard(item))
    card.querySelector('h2').textContent = item.name+' · $'+item.usd
    card.querySelector('p').textContent = item.id+' / '+item.switchType+' / '+(item.stock?'In stock':'Sold out')
    const button = card.querySelector('button')
    button.disabled = !item.stock
    button.onclick = () => review(preview({id:item.id}))
    cards.append(card)
  }
}
function review(result) {
  pending = result.item
  $('#heading').textContent = pending ? 'Review one keyboard' : 'Unavailable'
  $('#details').textContent = result.error ?? pending.name+' · $'+pending.usd+' · Demo only'
  $('#confirm').hidden = !pending
  $('#cancel').textContent = 'Cancel'
  modal.showModal()
  $('#cancel').focus()
}
$('#cancel').onclick = () => modal.close()
modal.onclose = () => { if (!modal.open) pending = null }
$('#confirm').onclick = () => {
  if (!modal.open || !pending) return
  const item = preview({id:pending.id}).item
  pending = null
  modal.close()
  if (!item || cart.filter(x=>x.id===item.id).length >= item.stock) {
    $('#status').textContent = 'No more stock available.'
    return
  }
  cart.push(item)
  $('#bag').textContent = 'Cart ('+cart.length+')'
}
$('#bag').onclick = () => {
  pending = null
  $('#heading').textContent = 'Your demo cart'
  $('#details').textContent = cart.map(p=>p.name).join(', ')+' · Total $'+cart.reduce((s,p)=>s+p.usd,0)
  $('#confirm').hidden = true
  $('#cancel').textContent = 'Close'
  modal.showModal()
}
form.onsubmit = event => {
  event.preventDefault()
  const input = {switchType:form.elements.switchType.value, maxUsd:form.elements.maxUsd.valueAsNumber}
  const result = search(input)
  show(result,input)
  event.respondWith?.(Promise.resolve(JSON.stringify(result)))
}
form.onreset = () => show({results:inventory})
async function enter() {
  const session = view = new AbortController()
  $('#toggle').textContent = 'Leave shop'
  form.hidden = cards.hidden = false
  show({results:inventory})
  const mode = $('#mode')
  mode.textContent = 'Opening shop…'
  try {
    const {connect} = await (solution ? import('./solution.mjs') : import('./starter.mjs'))
    if (session.signal.aborted) return
    const state = await connect({api:document.modelContext, form, show, review, signal:session.signal})
    if (!session.signal.aborted) mode.textContent = state
  } catch (error) {
    if (session.signal.aborted) return
    session.abort()
    mode.textContent = 'Registration failed · UI only'
    console.warn(error)
  }
}
$('#toggle').onclick = () => {
  if (!view) return enter()
  view.abort()
  view = null
  form.reset()
  form.hidden = cards.hidden = true
  $('#toggle').textContent = 'Return to shop'
  $('#status').textContent = 'Catalog closed'
  $('#mode').textContent = 'Tools disconnected'
}
window.addEventListener('pagehide',()=>view?.abort())
window.addEventListener('pageshow',e=>{if(e.persisted && view) enter()})
enter()
