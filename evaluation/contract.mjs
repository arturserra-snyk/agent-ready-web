import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'

export async function verify(phase, createSession) {
  if (!['05','06','07','08','09'].includes(phase)) throw Error('Use 05 through 09')
  const checks=[]
  async function check(name, run) {
    const app = await createSession()
    try { await run(app); checks.push(name) }
    finally { await app.dispose?.() }
  }
  const filters = {switchType:'silent',layout:'US',maxUsd:100}
  await check('Search and UI agree',async app=>{
    assert.deepEqual(await app.search(filters),{ids:['K01']})
    assert.deepEqual(await app.visibleIds(),['K01'])
  })
  if (+phase>=6) {
    await check('Boundaries, empty set and invalid input',async app=>{
      assert.deepEqual(await app.search({...filters,maxUsd:89}),{ids:['K01']})
      assert.deepEqual(await app.search({...filters,maxUsd:88}),{ids:[]})
      assert.deepEqual(await app.search({switchType:'silent',maxUsd:100}),{ids:['K05','K01']})
      for(const extra of [{maxUsd:-5},{maxUsd:'100'},{unexpected:true}]){
        const result=await app.search({...filters,...extra})
        assert.equal(typeof result.error,'string')
        assert.ok(result.error.trim().length)
        assert.deepEqual(await app.visibleIds(),['K05','K01'])
      }
    })
  }
  if (+phase>=7) {
    async function draft(app) {
      const result = await app.preview('K01')
      assert.equal(result.id,'K01')
      assert.equal(result.usd,89)
      assert.equal(result.quantity,1)
      assert.ok(result.token)
      assert.deepEqual(await app.state(),{cart:[],writes:0})
      return result.token
    }
    await check('Cancelled review cannot be committed', async app=>{
      const token=await draft(app)
      await app.cancel(token)
      assert.equal(await app.approve(token),false)
      assert.deepEqual(await app.state(),{cart:[],writes:0})
    })
    await check('Replayed approval has only one effect',async app=>{
      const token=await draft(app)
      assert.equal(await app.approve(token),true)
      await app.approve(token)
      assert.deepEqual(await app.state(),{cart:['K01'],writes:1})
    })
    for (const change of [{stock:0},{usd:99}]) {
      await check('Recheck '+Object.keys(change)[0]+' at approval',async app=>{
        const token=await draft(app)
        await app.update('K01',change)
        assert.equal(await app.approve(token),false)
        assert.deepEqual(await app.state(),{cart:[],writes:0})
      })
    }
  }
  if (+phase>=8) await check('Tool lifetime across three visits',async app=>{
    const names=await app.catalogTools()
    assert.ok(Array.isArray(names) && names.length>0)
    assert.equal(new Set(names).size,names.length)
    const expected=[...names].sort()
    for(let i=0;i<3;i++){
      await app.leave()
      assert.deepEqual(await app.catalogTools(),[])
      await app.enter()
      assert.deepEqual([...(await app.catalogTools())].sort(),expected)
    }
  })
  return checks
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const phase=process.argv[2]
  const adapter=await import(pathToFileURL(resolve('workspace/adapter.mjs')))
  for(const name of await verify(phase,adapter.createSession)) console.log('PASS',name)
  console.log('Adapter checks only. Verify native discovery and agent choice separately.')
}
