import {parse} from 'yaml'
import {marked} from 'marked'

function fields(value, expected){
  if(!value || Object.keys(value).sort().join() !== expected.split(' ').sort().join()){
    throw Error('Expected fields: '+expected)
  }
}

export function editions(source){
  const guide=parse(source)
  fields(guide,'name cycle topics')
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
      fields(item,'principles' in item?'anchor title text principles':'anchor title text')
      const {principles=[]}=item
      if(!Array.isArray(principles))throw Error('Expected a list of principles')
      return {...heading(item),text:translate(item.text),principles:principles.map(entry=>{
        fields(entry,'anchor title focus')
        return {...heading(entry),focus:translate(entry.focus)}
      })}
    })
    const slugs=new Set(['index','de','guide'])
    const topics=guide.topics.map(topic=>{
      fields(topic,'slug title text')
      const {slug}=topic
      if(typeof slug!=='string'||!/^[a-z][a-z0-9-]*$/.test(slug)||slugs.has(slug))throw Error('Invalid topic slug: '+slug)
      slugs.add(slug)
      const base=slug+(de?'.de':'')
      return {title:translate(topic.title),text:translate(topic.text),
        file:base+'.html',download:base+'.md',translation:slug+(de?'':'.de')+'.html'}
    })
    return {name,lang,topics,cycle:{...heading(cycle),intro,items},
      file:de?'de.html':'index.html',download:de?'guide.de.md':'guide.md',
      url:'https://pqx.design/'+(de?'de.html':''),
      t:(english,german)=>de?german:english}
  })
}

function groups(cycle,t){
  return cycle.items.flatMap(({title,anchor,translation,principles},i)=>principles.length?[{
    title,step:i+1,principles,
    anchor:t('principles-','prinzipien-')+anchor,
    translation:t('prinzipien-','principles-')+translation
  }]:[])
}

export function markdown({name,cycle,url,t,topics}){
  const link=({title,anchor})=>'['+title+']('+url+'#'+anchor+')'
  const phrases=cycle.intro.map(({step,words})=>link({title:words,anchor:cycle.items[step-1].anchor}))
  return ['# '+name,'## '+link(cycle),phrases.join(' '),
    '['+t('Try the print order','Druckauftrag ausprobieren')+']('+url+')',
    ...cycle.items.flatMap(item=>['### '+link(item),item.text]),
    ...groups(cycle,t).flatMap(group=>[
      '## '+t('Principles','Prinzipien')+' · '+group.step+' '+link(group),
      group.principles.map(p=>'- **'+link(p)+'** — '+p.focus).join('\n')
    ]),
    '---',topics.map(topic=>'['+topic.title+']('+new URL(topic.file,url)+')').join(' · ')
  ].join('\n\n')+'\n'
}

const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

function cycleContent({cycle,t}){
  const {anchor,translation,title,items,intro}=cycle
  const phrases=intro.map(({step,words})=>
    `<a data-step="${step}" href="#${items[step-1].anchor}">${escape(words)}</a>`).join(' ')
  const legacy={presentation:'representation',transition:'representation-2',uebergang:'darstellung-2',moeglichkeiten:'mglichkeiten'}
  const articles=items.map(item=>
    `<article id="${item.anchor}" data-translation="${item.translation}">
      <h3>${legacy[item.anchor]?`<span id="${legacy[item.anchor]}"></span>`:''}<a class="permalink" href="#${item.anchor}">${escape(item.title)}</a></h3>
      ${marked.parse(item.text)}</article>`).join('\n')
  const principles=groups(cycle,t).map(group=>
    `<section class="principles" id="${group.anchor}" data-translation="${group.translation}">
      <h2><span${group.anchor==='principles-presentation'?' id="principles-representation"':''}>${t('Principles','Prinzipien')} · 0${group.step}</span>${escape(group.title)}</h2>
      <dl>${group.principles.map(p=>
        `<div id="${p.anchor}" data-translation="${p.translation}">
          <dt><a class="permalink" href="#${p.anchor}">${escape(p.title)}</a></dt>
          <dd>${escape(p.focus)}</dd>
        </div>`).join('\n')}</dl>
    </section>`).join('\n')
  return `<div id="hero" hidden>
      <div id="lead"><h1>${escape(title)}</h1><p></p></div>
      <div id="example"></div>
    </div>
    <section class="guide-cycle" id="${anchor}" data-translation="${translation}">
      <h2>${escape(title)}</h2>
      <p>${phrases}</p>
      ${articles}</section>
    ${principles}`
}

export function html(guide,template,topic){
  const {name,cycle,topics,file,download,t}=guide
  const links=topics.map(item=>
    `<a href="./${item.file}"${item===topic?' aria-current="page"':''}>${escape(item.title)}</a>`).join('\n')
  const main=topic?`<article class="topic">
    <a class="back-link" href="./${file}">← ${escape(cycle.title)}</a>
    <h1>${escape(topic.title)}</h1>
    ${marked.parse(topic.text)}
  </article>`:cycleContent(guide)
  return template
    .replace(/{{([^|]+)\|([^}]+)}}/g,(_,en,de)=>t(en,de))
    .replaceAll('@name',()=>escape(name))
    .replace('@title',()=>escape(topic?.title??cycle.title))
    .replaceAll('@download',topic?.download??download)
    .replace('@home',file)
    .replace('@translation',topic?.translation??t('de.html','index.html'))
    .replace('@topics',()=>links)
    .replace('@orderScript',topic?'':'<script src="./order.js?v=@bundle"></script>')
    .replace('@main',()=>main)
}
