import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {editions,html,markdown} from '../src/content.mjs'
import {illustrate} from '../src/examples.mjs'
import {scene,seek} from '../src/order.mjs'

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8')
const source=read('content/guide.yaml')
const template=read('src/page.html')
const guides=editions(source)

test('both Markdown downloads come from the same content as the corresponding page',()=>{
  for(const guide of guides){
    const text=markdown(guide)
    const page=html(guide,template)
    assert.equal(text,read(guide.download),'Regenerate the guides with npm run build')
    assert.doesNotMatch(text,/<!--|data-example|@bundle/)
    const sections=[guide.cycle,...guide.groups,guide.notes]
    for(const section of sections){
      assert.ok(text.includes('## '+section.title+'\n'))
      for(const item of section.items){
        assert.ok(text.includes('### '+item.title+'\n'))
        assert.ok(text.includes(item.text))
        assert.ok(page.includes('id="'+item.anchor+'"'))
      }
    }
  }
})

test('one edit reaches both outputs while preserving the original link',()=>{
  const edited=editions(source.replace('Nobody wants paging','Try scrolling'))[0]
  assert.match(markdown(edited),/### Try scrolling/)
  assert.match(html(edited,template),/id="nobody-wants-paging">\s*<details><summary><h3>Try scrolling/)
  assert.throws(()=>editions(source.replace('de: Niemand will blättern','')),/Missing de translation/)
})

test('every Markdown link opens the matching lesson or scene in the same language',()=>{
  for(const guide of guides){
    const text=markdown(guide)
    const page=html(guide,template)
    for(const {comparison,try:action} of guide.groups.flatMap(group=>group.items)){
      if(action){
        const {scene:name,step}=action
        const hash='#try-'+name+'-'+step
        assert.ok(text.includes('('+guide.url+hash+')'))
        assert.ok(page.includes('href="'+hash+'"'))
        const sequence=scene(name)
        assert.ok(sequence,name)
        assert.equal(sequence[seek(sequence,0,step-1)].order.step,step-1)
      }
      if(comparison){
        const {id,before,after}=comparison
        assert.ok(page.includes('data-example="'+id+'"'))
        for(const [side,copy] of [['before',before],['after',after]]){
          assert.ok(text.includes('('+guide.url+'#'+side+'-'+id+')'))
          assert.ok(text.includes(copy))
          assert.ok(page.includes(copy))
          const {frames,still}=illustrate(id,side==='before')
          assert.ok(frames[still]?.order,id)
          assert.ok(frames.every(({aim})=>['','prints','total','plus','send','undo'].includes(aim)),id)
        }
      }
    }
  }
})
