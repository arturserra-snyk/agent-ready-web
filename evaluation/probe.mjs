import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'

const products = JSON.parse(readFileSync(new URL('../project/products.json',import.meta.url)))
const html = 'text/html', md = 'text/markdown'
export async function probe(phase, base, request=fetch) {
  if (!['00','01','02','03'].includes(phase)) throw Error('Choose a phase from 00 to 03')
  const origin = new URL(base)
  if (origin.protocol !== 'http:' || !['localhost','127.0.0.1','[::1]'].includes(origin.hostname))
    throw Error('Use an HTTP localhost origin')
  const results = []
  async function check(path, accept, status, type, facts=[], links=[]) {
    const row = {path,accept,errors:[]}
    results.push(row)
    try {
      const r = await request(new URL(path,origin.origin),{
        headers:{Accept:accept},redirect:'manual',signal:AbortSignal.timeout(5000)
      })
      const body = await r.text()
      row.bytes = Buffer.byteLength(body)
      row.status = r.status
      row.type = (r.headers.get('content-type')||'').split(';')[0].trim().toLowerCase()
      if (r.status !== status) row.errors.push('Expected status '+status)
      if (row.type !== type) row.errors.push('Expected '+type)
      if (+phase>=2 && path.startsWith('/products/') &&
          !r.headers.get('vary')?.split(',').some(s=>s.trim().toLowerCase()==='accept'))
        row.errors.push('Vary must include Accept')
      const text = type===html ? body.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,' ')
        .replace(/<[^>]+>/g,' ').replace(/\s+/g,' ') : body
      row.missing = facts.filter(s=>!text.toLowerCase().includes(s.toLowerCase()))
      if (+phase && row.missing.length) row.errors.push('Missing text: '+row.missing.join(', '))
      const pattern = type===html ? /<a\b[^>]*?\bhref\s*=\s*["']([^"']+)["']/gi : /\]\(([^)]+)\)/g
      const paths = Array.from(body.matchAll(pattern),m=>{
        try { const target = new URL(m[1],new URL(path,origin)); return target.origin===origin.origin ? target.pathname : '' }
        catch {return ''}
      })
      for (const link of links) if (!paths.includes(link)) row.errors.push('Missing link '+link)
    } catch (e) {row.errors.push(e.message)}
  }
  await check('/',html,200,html,[],+phase ? products.map(p=>'/products/'+p.id) : [])
  for (const p of products) {
    const path = '/products/'+p.id
    const accepts = +phase>=2 ? [html,md,html,md,'*/*'] : [html]
    for (const a of accepts) {
      const facts = [p.name,String(p.usd)]
      if (+phase>=2) facts.push(p.id,p.layout,p.switchType,p.stock?'in stock':'sold out')
      await check(path,a,200,a===md?md:html,facts,a===md?['/']:[])
    }
  }
  if (phase==='03') {
    for (const a of [html,md]) await check('/old/lagoon',a,404,a,[],['/products/K01','/llms.txt'])
    await check('/llms.txt','*/*',200,'text/plain',[],['/','/products/K01'])
  }
  return results
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  try {
    const results = await probe(process.argv[2],process.argv[3])
    console.table(results.map(r=>({...r,missing:r.missing?.join(', '),errors:r.errors.join('; ')})))
    if (results.some(r=>r.errors.length)) process.exitCode = 1
  } catch(e) { console.error(e.message); process.exitCode = 1 }
}
