import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {editions,html,markdown} from '../src/content.mjs'
import {scene,seek} from '../src/order.mjs'

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8')
const source=read('content/guide.yaml')
const template=read('src/page.html')
const guides=editions(source)

test('the opening maps its phrases to the same stages on the page and in Markdown',()=>{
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
  assert.throws(()=>editions(source.replace('step: 6','step: 2')),/Explain every stage/)
  assert.throws(()=>editions(source.replace('step: 6','step: 7')),/Invalid cycle phrase/)
})

test('the first six catalog groups follow the stage names and order in both languages',()=>{
  for(const guide of guides){
    const groups=guide.groups
    assert.deepEqual(groups.slice(0,6).map(g=>g.title),guide.cycle.items.map(s=>s.title))
    assert.deepEqual(groups.map(g=>g.step),[1,2,3,4,5,6,undefined,undefined])
    assert.deepEqual(groups.map(g=>g.items.map(i=>i.comparison?.id)),[
      ['canvas','actions','align'],
      ['reach','toggle'],['edit','scope','undo'],['commit',undefined],[undefined,'decision'],
      ['quiet','saving','history'],['share','recipient','second','conflict','links'],['slides','paging']
    ])
    for(const group of groups){
      assert.ok(markdown(guide).includes(']('+guide.url+'#'+group.anchor+')'))
    }
  }
  const updated=editions(source.replace('en: Representation','en: Reading'))[0]
  assert.equal(updated.groups[0].title,'Reading')
  assert.throws(()=>editions(source.replace('groups:\n  - step: 1','groups:\n  - step: 3')),/Missing principles/)
})

test('Foundations points to existing principles without copying their content',()=>{
  for(const guide of guides){
    const text=markdown(guide)
    const page=html(guide,template)
    const {links,anchor}=guide.foundations
    assert.ok(page.includes('href="#'+anchor+'"'))
    assert.deepEqual(links.map(entry=>entry.comparison.id),['second','conflict','paging'])
    for(const entry of links){
      assert.ok(text.includes(entry.foundation+' → ['+entry.title+']('+guide.url+'#'+entry.anchor+')'))
      assert.equal(page.split('id="'+entry.anchor+'"').length,2)
    }
  }
})

test('both Markdown downloads come from the same content as the corresponding page',()=>{
  for(const guide of guides){
    const text=markdown(guide)
    const page=html(guide,template)
    assert.equal(text,read(guide.download),'Regenerate the guides with npm run build')
    assert.doesNotMatch(text,/<!--|data-example|@bundle/)
    const sections=[guide.cycle,...guide.groups,guide.foundations,guide.notes]
    for(const section of sections){
      assert.ok(text.includes('## ['+section.title+']('+guide.url+'#'+section.anchor+')\n'))
      for(const item of section.items){
        assert.ok(text.includes('### ['+item.title+']('+guide.url+'#'+item.anchor+')\n'))
        assert.ok(text.includes(item.text))
        assert.ok(page.includes('id="'+item.anchor+'"'))
        assert.ok(page.includes('href="#'+item.anchor+'"'))
      }
    }
  }
})

test('headings link to their translations and old bookmarks still reach a heading',()=>{
  const entries=guide=>[guide.cycle,...guide.groups,guide.foundations,guide.notes].flatMap(section=>[section,...section.items])
  const former=new Set(Object.keys(guides[0].formerAnchors))
  for(const guide of guides){
    const other=entries(guides.find(item=>item.lang!==guide.lang))
    const page=html(guide,template)
    for(const entry of entries(guide)){
      assert.equal(other.find(item=>item.anchor===entry.translation)?.translation,entry.anchor)
      if(entry.aliases.length){
        for(const id of entry.aliases)assert.ok(page.includes('id="'+id+'"'))
        former.delete(entry.anchor)
      }
    }
  }
  assert.equal(former.size,0,'A former anchor must belong to a current heading')
})

test('one edit reaches both outputs while preserving the original link',()=>{
  const edited=editions(source.replace('Nobody wants paging','Try scrolling'))[0]
  assert.ok(markdown(edited).includes('### [Try scrolling]('+edited.url+'#nobody-wants-paging)'))
  assert.match(html(edited,template),/href="#nobody-wants-paging">Try scrolling<\/a>/)
  assert.throws(()=>editions(source.replace('de: Niemand will blättern','')),/Missing de translation/)
  assert.throws(()=>editions(source.replace('multiple-languages-and-light-and-dark-modes-by-day-two','nobody-wants-paging')),/Invalid guide anchor/)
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
        const {id,title,before,after}=comparison
        assert.ok(page.includes('data-example="'+id+'"'))
        assert.ok(text.includes('['+title+']('+guide.url+'#before-'+id+')'))
        assert.ok(page.includes('href="#before-'+id+'"'))
        for(const [side,copy] of [['before',before],['after',after]]){
          assert.ok(text.includes('('+guide.url+'#'+side+'-'+id+')'))
          assert.ok(text.includes(copy))
          assert.ok(page.includes(copy))
          assert.ok(page.includes('id="'+side+'-'+id+'"'))
        }
      }
    }
  }
})
