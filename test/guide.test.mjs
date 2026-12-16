import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {editions,html,markdown} from '../src/content.mjs'

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8')
const source=read('content/guide.yaml')
const template=read('src/page.html')
const guides=editions(source)

test('each phrase links to its stage and the last two restart the cycle',()=>{
  for(const guide of guides){
    const text=markdown(guide)
    const page=html(guide,template)
    const {items,intro}=guide.cycle
    const sequence=[...items,items[0],items[1]]
    const opening=sequence.map(({anchor},i)=>'['+intro[i].words+']('+guide.url+'#'+anchor+')')
    assert.ok(text.includes(opening.join(' ')))
    for(const {step,words} of intro){
      const {anchor}=items[step-1]
      assert.ok(page.includes('data-step="'+step+'" href="#'+anchor+'">'+words+'</a>'))
    }
  }
  assert.throws(()=>editions(source.replace('step: 6','step: 2')),/Follow the six stages/)
  assert.throws(()=>editions(source.replace('step: 1','step: 7')),/Follow the six stages/)
})

test('the published downloads and fallback pages share the same six translated stages',()=>{
  for(const guide of guides){
    const text=markdown(guide)
    const page=html(guide,template)
    const other=guides.find(item=>item.lang!==guide.lang)
    assert.equal(text,read(guide.download),'Regenerate the guides with npm run build')
    assert.equal(text.match(/^### /gm).length,6)
    assert.equal(page.match(/<article /g).length,6)
    assert.doesNotMatch(page,/@(?:name|cycle|catalog|principles|notes|proof)|{{|data-example/)
    assert.match(page,/<header[^>]*>[\s\S]*href="https:\/\/github.com\/lcorneliussen\/pqx\/issues"[^>]*>[^<]*GitHub[^<]*<svg/)
    for(const [index,item] of [guide.cycle,...guide.cycle.items].entries()){
      assert.equal(item.translation,[other.cycle,...other.cycle.items][index].anchor)
      assert.ok(text.includes('['+item.title+']('+guide.url+'#'+item.anchor+')'))
      assert.ok(page.includes('id="'+item.anchor+'" data-translation="'+item.translation+'"'))
      if(item.text)assert.ok(text.includes(item.text))
    }
  }
})

test('reject unpublished sections, incomplete translations and duplicate stage links',()=>{
  assert.throws(()=>editions(source+'backlog: []\n'),/Expected fields/)
  assert.throws(()=>editions(source.replace('de: Darstellung','de: ""')),/Missing de translation/)
  assert.throws(()=>editions(source.replace('en: transition','en: representation')),/Invalid guide anchor/)
})

test('publish only the four Representation principles in the agreed order',()=>{
  for(const guide of guides){
    const page=html(guide,template)
    const text=markdown(guide)
    const principles=guide.cycle.items[0].principles
    assert.deepEqual(principles.map(p=>guide.lang==='en'?p.anchor:p.translation),[
      'skip-the-ceremony','read-first-edit-second','maintain-visual-hierarchy','dance-the-proximity-dance'
    ])
    assert.equal(page.match(/class="principles"/g).length,1)
    let offset=0
    for(const p of principles){
      assert.ok(page.includes('id="'+p.anchor+'" data-translation="'+p.translation+'"'))
      assert.ok(page.includes('<dd>'+p.focus+'</dd>'))
      const position=text.indexOf('['+p.title+']('+guide.url+'#'+p.anchor+')** — '+p.focus)
      assert.ok(position>offset)
      offset=position
    }
  }
  assert.throws(()=>editions(source.replace('Optimize for understanding','""')),/Missing en translation/)
})
