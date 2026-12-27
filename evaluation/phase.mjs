import {readdirSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
const id = process.argv[2]
const phase = readdirSync('phases').find(p=>p.startsWith(id+'-'))
if (!phase || !/^0[0-9]$/.test(id)) throw Error('Use a phase from 00 to 09')
const dir = join('workspace','records',id)
mkdirSync(dir,{recursive:true})
for (const name of ['decision.md','experiment.md','runs.jsonl',...(id==='09'?['release.md']:[])]) {
  const text = name.endsWith('.md') ? readFileSync('templates/'+name,'utf8').replace('PHASE',phase) : ''
  try { writeFileSync(join(dir,name),text,{flag:'wx'}) }
  catch(e) { if(e.code!=='EEXIST') throw e }
}
console.log('Read phases/'+phase+'/README.md and record your work in '+dir)
