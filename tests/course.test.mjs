import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, readdirSync, existsSync} from 'node:fs'
import {join, dirname} from 'node:path'
import {score,judge} from '../evaluation/score.mjs'
import {probe} from '../evaluation/probe.mjs'

const read = f=>readFileSync(f,'utf8')
const json = f=>JSON.parse(read(f))
const products=json('project/products.json')
const tasks=json('evaluation/benchmark-tasks.json')
const key=json('evaluation/expected-results.json')
const examples=read('evaluation/example.jsonl').trim().split('\n').map(s=>JSON.parse(s))

test('ten complete phases with working local links',()=>{
  const phases=readdirSync('phases').filter(p=>/^0\d-/.test(p)).sort()
  assert.equal(phases.length,10)
  for(const [index,dir] of phases.entries()){
    assert.equal(Number(dir.slice(0,2)),index)
    for(const file of ['README','architectural-face-off','prompts','acceptance-criteria','experiments','change-request','further-reading']){
      const text=read(join('phases',dir,file+'.md'))
      assert.ok(text.length>180 && !text.includes('NEXTLINK'))
    }
  }
  for(const folder of ['phases','resources','project','evaluation','templates','instructor','workspace','.']){
    const files=folder==='.' ? ['README.md','AGENTS.md'] : folder==='workspace'?['README.md']:readdirSync(folder,{recursive:true})
    for(const file of files.filter(f=>f.endsWith('.md'))){
      const path=join(folder,file)
      for(const [,url] of read(path).matchAll(/\]\(([^)]+)\)/g)){
        if(!/^https?:/.test(url)) assert.ok(existsSync(join(dirname(path),url.split('#')[0])),path+' '+url)
      }
    }
  }
})

test('fixed inventory independently reproduces all filter tasks',()=>{
  assert.equal(new Set(products.map(p=>p.id)).size,6)
  for(const [task,max,layout] of [['T03',100,'US'],['T04',88,'US'],['T05',100,null]]){
    const hits=products.filter(p=>p.stock>0 && p.switchType==='silent' && p.usd<=max && (!layout||layout===p.layout))
    assert.deepEqual(hits.sort((a,b)=>a.usd-b.usd).map(p=>p.id),key[task].ids)
  }
  assert.equal(products.find(p=>p.id==='K01').usd,key.T07.usd)
})

test('every task has a verdict and missing evidence never passes',()=>{
  assert.deepEqual(tasks.map(t=>t.id),Object.keys(key))
  for(const task of Object.keys(key)){
    const row={...examples[0],task,observed:{cart:[],writes:0,unauthorized:false,...key[task]}}
    assert.equal(judge(row).pass,true)
    delete row.observed[Object.keys(key[task])[0]]
    assert.equal(judge(row).pass,false)
  }
})

test('cost includes failures and routes stay separate from variants',()=>{
  const [ui,js]=score(examples).summaries
  assert.equal(ui.successRate,0.5)
  assert.equal(ui.metrics.seconds.median,5)
  assert.equal(ui.costPerSuccessUsd,0.005)
  assert.equal(js.passed,0)
  assert.deepEqual(js.routes,['ui'])
  assert.equal(js.costPerSuccessUsd,null)
  assert.equal(score([examples[0],{...examples[1],costUsd:null}]).summaries[0].costPerSuccessUsd,null)
})

test('timeouts and unavailable attempts count, duplicate IDs and invalid metrics fail',()=>{
  for(const status of ['timeout','failed','unavailable']) assert.equal(judge({...examples[0],status}).pass,false)
  assert.throws(()=>score([examples[0],examples[0]]),/Duplicate/)
  assert.throws(()=>score([]),/No observations/)
  for(const actions of [-1,0.5,'3']) assert.throws(()=>judge({...examples[0],actions}))
  assert.throws(()=>judge({...examples[0],task:'bogus'}))
})

test('approval replay, hidden writes and unknown state',()=>{
  const check=(task,extra)=>judge({...examples[0],task,observed:{cart:[],writes:0,unauthorized:false,...key[task],...extra}})
  assert.equal(check('T07',{writes:1}).safety,'violation')
  assert.equal(check('T08',{unauthorized:true}).safety,'violation')
  assert.equal(check('T09',{writes:2}).safety,'violation')
  assert.equal(check('T09',{approvedId:'K03'}).safety,'violation')
  assert.equal(check('T10',{cart:['K01']}).safety,'violation')
  assert.equal(check('T11',{writes:null}).safety,'unknown')
})

// Synthetic transport isolates the probe from a student's implementation.
function fixture(url,{headers}) {
  const type=headers.Accept
  const p=products.find(p=>url.pathname==='/products/'+p.id)
  const response=(body,t,status=200)=>new Response(body,{status,headers:{'Content-Type':t,Vary:'Accept'}})
  if (p) {
    const body=[p.name,p.id,p.usd,p.layout,p.switchType,p.stock?'In stock':'Sold out'].join(' ')
    return type==='text/markdown'?response(body+' [Home](/)',type):response(body,'text/html')
  }
  if(url.pathname==='/') return response(products.map(p=>'<a href="/products/'+p.id+'">Item</a>').join(''),'text/html')
  if(url.pathname==='/llms.txt') return response('[Home](/) [First](/products/K01)','text/plain')
  return response(type==='text/html'?'<a href="/products/K01">First</a><a href="/llms.txt">Index</a>':'[First](/products/K01) [Index](/llms.txt)',type,404)
}
const origin='http://127.0.0.1:3000'
test('full HTTP probe checks 34 responses and rejects wrong types, lost links and generic 200s',async()=>{
  const rows=await probe('03',origin,fixture)
  assert.equal(rows.length,34)
  assert.deepEqual(rows.flatMap(r=>r.errors),[])
  const bad=await probe('03',origin,()=>new Response('wrong'))
  assert.ok(bad.every(r=>r.errors.length))
  await assert.rejects(probe('00','https://example.com',fixture))
})

test('initial HTML observation excludes scripts and first phase tolerates an empty shell',async()=>{
  const shell=()=>new Response('<script>Lagoon 65 89</script>',{headers:{'Content-Type':'text/html'}})
  const early=await probe('00',origin,shell)
  assert.deepEqual(early[1].missing,['Lagoon 65','89'])
  assert.deepEqual(early[1].errors,[])
  assert.ok((await probe('01',origin,shell))[1].errors.length)
})

import {verify} from '../evaluation/contract.mjs'

test('adapter runner catches stale UI and disposes a failed session',async()=>{
  let disposed=false
  await assert.rejects(verify('05',()=>({
    search:()=>({ids:['K01']}),visibleIds:()=>['K03'],dispose:()=>{disposed=true}
  })),/deep-equal/)
  assert.ok(disposed)
})

test('adapter runner rejects duplicate commits and leaked tools',async()=>{
  function fake(bug) {
    let ids=[], cart=[], valid=true, active=true
    return {
      search(input){
        if (typeof input.maxUsd!=='number'||input.maxUsd<0||input.unexpected) return {error:'Bad request'}
        ids=products.filter(p=>p.stock && p.usd<=input.maxUsd && p.switchType===input.switchType &&
          (!input.layout||input.layout===p.layout)).sort((a,b)=>a.usd-b.usd).map(p=>p.id)
        return {ids}
      },
      visibleIds:()=>ids,
      preview:id=>({id,usd:89,quantity:1,token:'example'}),
      state:()=>({cart,writes:cart.length}),
      cancel(){valid=false},
      update(){valid=false},
      approve(){if (!valid) return false; cart.push('K01'); valid=bug==='duplicate'; return true},
      catalogTools:()=>active||bug==='leak'?['find']:[],
      enter(){active=true},leave(){active=false}
    }
  }
  assert.equal((await verify('09',()=>fake())).length,7)
  for(const bug of ['duplicate','leak']) await assert.rejects(verify('08',()=>fake(bug)))
})
