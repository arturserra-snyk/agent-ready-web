export const inventory = [
  {id:'K01', name:'Lagoon 65', switchType:'silent', usd:89, stock:4},
  {id:'K02', name:'Orchid 75', switchType:'tactile', usd:99, stock:7},
  {id:'K03', name:'Solar 65', switchType:'silent', usd:69, stock:0},
  {id:'K04', name:'Graphite 75', switchType:'silent', usd:129, stock:2}
]

export function search(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
      Object.keys(input).some(k => !['switchType','maxUsd'].includes(k)))
    return {error:'Use switchType and maxUsd only.'}
  const {switchType, maxUsd} = input
  if (!['all','silent','tactile'].includes(switchType))
    return {error:'Choose all, silent or tactile.'}
  if (!Number.isInteger(maxUsd) || maxUsd < 0 || maxUsd > 999)
    return {error:'Use a whole dollar limit from 0 to 999.'}
  const results = inventory.filter(p => p.stock && p.usd <= maxUsd &&
    (switchType === 'all' || p.switchType === switchType))
  return {results}
}

export function preview(input) {
  if (!input || typeof input !== 'object' || Object.keys(input).length !== 1 ||
      !Object.hasOwn(input,'id')) return {error:'Provide only the keyboard id.'}
  const item = inventory.find(p => p.id === input.id)
  if (!item?.stock) return {error:'Choose an in-stock keyboard from the results.'}
  return {item, quantity:1, status:'awaiting_confirmation'}
}
