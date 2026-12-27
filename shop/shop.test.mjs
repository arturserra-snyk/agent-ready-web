import test from 'node:test'
import assert from 'node:assert/strict'
import {search, preview} from './catalog.mjs'
import {connect} from './solution.mjs'
import {connect as baseline} from './starter.mjs'
const query = {switchType:'silent',maxUsd:100}

test('availability, inclusive price boundary, empty results and invalid inputs',()=>{
  assert.deepEqual(search({...query,maxUsd:89}).results.map(p=>p.id),['K01'])
  assert.deepEqual(search({...query,maxUsd:88}).results,[])
  for(const maxUsd of [null,'100',-1,2.2,1000]) assert.ok(search({...query,maxUsd}).error)
  assert.ok(search({...query,stock:1}).error)
  assert.ok(search({switchType:'cheap',maxUsd:100}).error)
  for(const input of [null,{id:'K03'},{id:'K11'},{id:'K01',usd:0}]) assert.ok(preview(input).error)
})

test('solution works without a browser API',async()=>{
  assert.equal(await connect({}), 'UI only')
})

for (const [name, mount] of (process.env.CHECK_STARTER ? [['starter',baseline]] : [['solution',connect]])) {
  test(name+' tool contract',async()=>{
    const tools = new Map()
    const controller = new AbortController()
    let shown, reviewed
    const api = {registerTool(tool,{signal}){
      assert.ok(!tools.has(tool.name))
      tools.set(tool.name,tool)
      signal.addEventListener('abort',()=>tools.delete(tool.name))
    }}
    await mount({api,signal:controller.signal,show:r=>shown=r,review:r=>reviewed=r})
    const find = tools.get('find_keyboards')
    assert.ok(find,'Register find_keyboards first')
    assert.equal(find.inputSchema.additionalProperties,false)
    const result = await find.execute(query)
    assert.deepEqual(result,search(query))
    assert.deepEqual(shown,result)
    assert.ok((await find.execute({...query,maxUsd:-1})).error)
    if (name==='solution' || process.env.CHECK_STARTER==='full') {
      const draft = tools.get('preview_cart_item')
      assert.ok(draft,'Register preview_cart_item')
      assert.deepEqual(await draft.execute({id:'K01'}),preview({id:'K01'}))
      assert.equal(reviewed.status,'awaiting_confirmation')
      assert.ok((await draft.execute({id:'K03'})).error)
    }
    controller.abort()
    assert.equal(tools.size,0)
  })
}

test('leaving during the first registration prevents the second tool', async () => {
  const view = new AbortController()
  const names = []
  const api = {
    async registerTool(tool, {signal}) {
      assert.equal(signal, view.signal)
      names.push(tool.name)
      await Promise.resolve()
      view.abort()
    }
  }
  await connect({api,signal:view.signal})
  assert.deepEqual(names,['find_keyboards'])
})
