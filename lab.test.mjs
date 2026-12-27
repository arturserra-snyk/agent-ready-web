import test from 'node:test'
import assert from 'node:assert/strict'
import {search,register} from './library.mjs'
import {server} from './server.mjs'
test('known resources and useful failures',()=>{
  assert.equal(search({query:'AI'}).results.length,3)
  for(const [query,key] of [['Under Control','are-your-agents-under-control'],['6 Risks','six-ways-ai-agents-act'],['3 risk vectors','three-places-ai-agents-introduce-risk-in-dev']])
    assert.equal(search({query}).results[0].url,'https://snyk.io/lp/'+key+'/')
  assert.deepEqual(search({query:'absent'}).results,[])
  for(const query of [null,' ',3,'x'.repeat(201)]) assert.ok(search({query}).error)
})
test('same handler, optional API and cleanup',async()=>{
  let tool,signal
  const session=register({registerTool(t,o){tool=t;signal=o.signal}},()=>{})
  assert.equal(await session.ready,true)
  const input={query:'AI'}
  assert.deepEqual(tool.execute(input),search(input))
  session.close()
  assert.equal(signal.aborted,true)
  assert.equal(await register(undefined,()=>{}).ready,false)
})
test('media types, vary header and recovery path',async t=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  const get=(p,Accept='text/markdown')=>fetch('http://127.0.0.1:'+server.address().port+p,{headers:{Accept}})
  const missing=await get('/missing')
  assert.equal(missing.status,404)
  assert.match(await missing.text(),/llms.txt/)
  assert.match(await (await get('/llms.txt')).text(),/resources/)
  for(const mime of ['text/markdown','text/html']){
    const res=await get('/resources',mime)
    assert.equal(res.headers.get('vary'),'Accept')
    assert.ok(res.headers.get('content-type').startsWith(mime))
    assert.equal((await res.text()).match(/https:\/\/snyk.io/g).length,3)
  }
})
