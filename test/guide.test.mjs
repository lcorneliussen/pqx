import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {illustrate} from '../src/examples.mjs'
import {scene,seek} from '../src/order.mjs'

const guides=['guide.md','guide.de.md'].map(name=>readFileSync(new URL('../'+name,import.meta.url),'utf8'))

test('both guides offer the same scenes and every Try it link reaches its step',()=>{
  const links=text=>[...text.matchAll(/<!-- try (\w+) (\d+) -->/g)].map(([,name,n])=>[name,Number(n)-1])
  const entries=links(guides[0])
  assert.deepEqual(links(guides[1]),entries)
  for(const [name,step] of entries){
    const sequence=scene(name)
    assert.ok(sequence,name)
    assert.equal(sequence[seek(sequence,0,step)].order.step,step)
  }
})

test('each comparison has a title, two versions and a still frame in both languages',()=>{
  function examples(text){
    const entries=[...text.matchAll(/<!-- example (\w+) -->\n\n((?:>[^\n]*\n)+)/g)]
    for(const [,key,block] of entries){
      assert.equal(block.split('\n>\n').length,3,key)
      for(const before of [true,false]){
        const {frames,still}=illustrate(key,before)
        assert.ok(frames[still]?.order,key)
        assert.ok(frames.every(({aim})=>['','prints','total','plus','send','undo'].includes(aim)),key)
      }
    }
    return entries.map(([,key])=>key)
  }
  const keys=examples(guides[0])
  assert.ok(keys.length>0)
  assert.equal(new Set(keys).size,keys.length)
  assert.deepEqual(examples(guides[1]),keys)
})
