import {parse} from 'yaml'
import {marked} from 'marked'

function fields(value, expected){
  if(!value || Object.keys(value).sort().join() !== expected.split(' ').sort().join()){
    throw Error('Expected fields: '+expected)
  }
}

export function editions(source){
  const guide=parse(source)
  fields(guide,'name cycle')
  const {name,cycle}=guide
  fields(cycle,'anchor title intro items')
  if(typeof name!=='string'||!name.trim())throw Error('Missing name')
  if(!Array.isArray(cycle.items)||cycle.items.length!==6)throw Error('The cycle needs six stages')
  const sequence=[1,2,3,4,5,6,1,2]
  if(!Array.isArray(cycle.intro)||cycle.intro.length!==sequence.length ||
    cycle.intro.some(({step},i)=>step!==sequence[i]))throw Error('Follow the six stages and return to the first two')

  return ['en','de'].map(lang=>{
    const de=lang==='de'
    const anchors=new Set()
    function translate(pair){
      fields(pair,'en de')
      if(typeof pair[lang]!=='string'||!pair[lang].trim())throw Error('Missing '+lang+' translation')
      return pair[lang].trim()
    }
    function heading(entry){
      const anchor=translate(entry.anchor)
      if(!/^[a-z0-9-]+$/.test(anchor)||anchors.has(anchor))throw Error('Invalid guide anchor: '+anchor)
      anchors.add(anchor)
      return {anchor,translation:entry.anchor[de?'en':'de'],title:translate(entry.title)}
    }
    const intro=cycle.intro.map(part=>{
      fields(part,'step words')
      return {step:part.step,words:translate(part.words)}
    })
    const items=cycle.items.map(item=>{
      fields(item,'anchor title text')
      return {...heading(item),text:translate(item.text)}
    })
    return {name,lang,cycle:{...heading(cycle),intro,items},
      file:de?'de.html':'index.html',download:de?'guide.de.md':'guide.md',
      url:'https://pqx.design/'+(de?'de.html':''),
      t:(english,german)=>de?german:english}
  })
}

export function markdown({name,cycle,url,t}){
  const link=({title,anchor})=>'['+title+']('+url+'#'+anchor+')'
  const phrases=cycle.intro.map(({step,words})=>link({title:words,anchor:cycle.items[step-1].anchor}))
  return ['# '+name,'## '+link(cycle),phrases.join(' '),
    '['+t('Try the print order','Druckauftrag ausprobieren')+']('+url+')',
    ...cycle.items.flatMap(item=>['### '+link(item),item.text])].join('\n\n')+'\n'
}

const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

export function html({name,cycle,t},template){
  const {anchor,translation,title,items,intro}=cycle
  const phrases=intro.map(({step,words})=>
    `<a data-step="${step}" href="#${items[step-1].anchor}">${escape(words)}</a>`).join(' ')
  const legacy={transition:'representation-2',uebergang:'darstellung-2',moeglichkeiten:'mglichkeiten'}
  const articles=items.map(item=>
    `<article id="${item.anchor}" data-translation="${item.translation}">
      <h3>${legacy[item.anchor]?`<span id="${legacy[item.anchor]}"></span>`:''}<a class="permalink" href="#${item.anchor}">${escape(item.title)}</a></h3>
      ${marked.parse(item.text)}</article>`).join('\n')
  return template
    .replace(/{{([^|]+)\|([^}]+)}}/g,(_,en,de)=>t(en,de))
    .replaceAll('@name',()=>escape(name))
    .replace('@title',()=>escape(title))
    .replace('@cycle',()=>`<section class="guide-cycle" id="${anchor}" data-translation="${translation}">
      <h2>${escape(title)}</h2>
      <p>${phrases}</p>
      ${articles}</section>`)
}
