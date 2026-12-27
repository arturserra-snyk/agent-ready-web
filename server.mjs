import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {resources} from './library.mjs'
import {pathToFileURL} from 'node:url'

const files = new Map([['/', 'index.html'], ['/library.mjs','library.mjs'], ['/app.mjs','app.mjs'], ['/guide.pdf','guide.pdf']])
for (const name of ['index.html','store.css','view.mjs','catalog.mjs','starter.mjs','solution.mjs']) {
  files.set('/shop/'+name, 'shop/'+name)
}
files.set('/shop/', 'shop/index.html')
export const server = createServer(async (req,res) => {
  const path = req.url.split('?')[0]
  function send(status, mime, body, extra={}) {
    res.writeHead(status, {'Content-Type': mime + (mime === 'application/pdf' ? '' : '; charset=utf-8'), ...extra})
    res.end(body)
  }
  if (path === '/llms.txt') return send(200, 'text/plain', '# Search lab\n\n## Guides\n- [Resource library](/resources)\n')
  // Only the two exact media types in the exercise are supported.
  const md = req.headers.accept === 'text/markdown'
  const reply = (code, markdown, html) => send(code, md?'text/markdown':'text/html', md?markdown:'<!doctype html><meta charset="utf-8">'+html, {Vary:'Accept'})
  if (path === '/resources') return reply(200,
    '# Guides\n\n'+resources.map(r=>'- ['+r.title+']('+r.url+')').join('\n'),
    '<h1>Guides</h1><ul>'+resources.map(r=>'<li><a href="'+r.url+'">'+r.title+'</a></li>').join('')+'</ul>')
  if (!files.has(path)) return reply(404, '# Page missing\n\n[Guide index](/llms.txt)', '<h1>Page missing</h1><a href="/llms.txt">Guide index</a>')
  try {
    const data = await readFile(new URL(files.get(path), import.meta.url))
    send(200,path.endsWith('.css')?'text/css':files.get(path).endsWith('.html')?'text/html':path==='/guide.pdf'?'application/pdf':'text/javascript',data)
  } catch { send(404,'text/plain','File unavailable') }
})
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  server.listen(Number(process.env.PORT ?? 4173),'127.0.0.1',()=>console.log('Open http://127.0.0.1:'+server.address().port))
