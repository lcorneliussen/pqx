import {parse} from 'yaml'
import {marked} from 'marked'
import {compare} from './comparisons.mjs'

// The order, anchors and example targets belong to the guide. Only copy varies by language.
function translate(value,lang){
  if(Array.isArray(value))return value.map(item=>translate(item,lang))
  if(value===null||typeof value!=='object')return value
  if('en' in value || 'de' in value){
    if(typeof value[lang]!=='string'||!value[lang].trim())throw Error('Missing '+lang+' translation')
    return value[lang].trimEnd()
  }
  const result=Object.fromEntries(Object.entries(value).map(([name,item])=>[name,translate(item,lang)]))
  if(value.anchor)result.translation=value.anchor[lang==='en'?'de':'en']
  return result
}

export function editions(source){
  const canonical=parse(source)
  return ['en','de'].map(lang=>{
    const edition=translate(canonical,lang)
    const {cycle,groups,notes}=edition
    const anchors=new Set()
    const ids=new Set()
    if(cycle.items.length!==6)throw Error('The cycle needs six stages')
    for(const {step,words} of cycle.intro){
      if(!Number.isInteger(step)||!cycle.items[step-1]||!words)throw Error('Invalid cycle phrase for step '+step)
    }
    if(new Set(cycle.intro.map(part=>part.step)).size!==cycle.items.length)throw Error('Explain every stage of the cycle')
    // The catalog follows the cycle. Topics that span the whole cycle follow it.
    const prefix=lang==='en'?'principles-':'prinzipien-'
    const other=lang==='en'?'prinzipien-':'principles-'
    for(const [index,stage] of cycle.items.entries()){
      const group=groups[index]
      if(group?.step!==index+1||!group.items.length)throw Error('Missing principles for '+stage.title)
      group.title=stage.title
      group.anchor=prefix+stage.anchor
      group.translation=other+stage.translation
    }
    if(groups.slice(cycle.items.length).some(group=>group.step!==undefined))throw Error('Unexpected cycle stage')
    for(const section of [cycle,...groups,notes]){
      for(const entry of [section,...section.items]){
        const {anchor,title,comparison}=entry
        entry.aliases=[].concat(edition.formerAnchors?.[anchor]??[])
        for(const id of [anchor,...entry.aliases]){
          if(!title||!id||!/^[a-z0-9-]+$/.test(id)||anchors.has(id))throw Error('Invalid guide anchor: '+id)
          anchors.add(id)
        }
        if(section!==entry && groups.includes(section) && !comparison)throw Error('Missing comparison: '+anchor)
        if(comparison){
          if(!/^[a-z]+$/.test(comparison.id)||ids.has(comparison.id))throw Error('Invalid example: '+comparison.id)
          ids.add(comparison.id)
        }
      }
    }
    const de=lang==='de'
    return {...edition,lang,file:de?'de.html':'index.html',download:de?'guide.de.md':'guide.md',
      url:'https://pqx.design/'+(de?'de.html':''),
      t:(english,german)=>de?german:english}
  })
}

const target=action=>'#try-'+action.scene+'-'+action.step
const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

export function markdown({name,tagline,description,cycle,groups,notes,url,t}){
  const parts=['# '+name,tagline,description]
  const link=(label,hash='')=>'['+label+']('+url+hash+')'
  for(const section of [cycle,...groups,notes]){
    if(section===groups[0]){
      parts.push('**'+link(t('Principles','Prinzipien'),'#principles')+'**\n\n'+
        groups.map(({anchor,title,step})=>link((step?step+' ':'')+title,'#'+anchor)).join(' · '))
    }
    parts.push('## '+link(section.title,'#'+section.anchor))
    if(section===cycle){
      parts.push(cycle.intro.map(({step,words})=>link(words,'#'+cycle.items[step-1].anchor)).join(' '))
      parts.push(link(t('Try the print order','Druckauftrag ausprobieren')))
    }
    for(const {anchor,title,text,comparison,try:action} of section.items){
      parts.push('### '+link(title,'#'+anchor),text)
      if(comparison){
        const {title,id,before,after}=comparison
        parts.push([
          '> **'+link(title,'#before-'+id)+'**',
          '> **'+link(t('Before','Vorher'),'#before-'+id)+'** '+before,
          '> **'+link(t('After','Nachher'),'#after-'+id)+'** '+after
        ].join('\n>\n'))
      }
      if(action){
        const hint=action.hint?action.hint+' ':''
        parts.push(hint+link(t('Try it','Ausprobieren'),target(action)))
      }
    }
  }
  return parts.join('\n\n')+'\n'
}

export function html({name,status,tagline,cycle,groups,notes,t},template){
  const principles=groups.flatMap(group=>group.items)
  const nextId=new Map(principles.map((item,i)=>[item.anchor,principles[i+1]?.comparison.id]))
  const bookmarks=aliases=>aliases.map(id=>`<span id="${id}"></span>`).join('')
  function article({anchor,translation,aliases,title,text,comparison,try:action},note){
    const heading=`<h3>${bookmarks(aliases)}<a class="permalink" href="#${anchor}">${escape(title)}</a></h3>`
    let copy=marked.parse(text)
    const trial=action?`<a class="try" href="${target(action)}">${t('Try it','Ausprobieren')} ↑</a>`:''
    if(comparison)copy=compare(comparison,t)+copy
    if(action){
      const hint=action.hint?marked.parseInline(action.hint)+' ':''
      copy+=`<p>${hint}${trial}</p>\n`
    }
    const next=nextId.get(anchor)
    const forward=next?`<a class="next-principle" href="#before-${next}">${t('Next principle','Nächstes Prinzip')} ↓</a>`:''
    return `<article id="${anchor}" data-translation="${translation}">
        ${heading}
        ${note?copy:`<div class="advice">${copy}${forward}</div>`}
      </article>`
  }
  function section({anchor,translation,aliases,title,items,step},kind){
    const intro=kind==='guide-cycle'?'<p>'+cycle.intro.map(({step,words})=>
      `<a data-step="${step}" href="#${items[step-1].anchor}">${escape(words)}</a>`).join(' ')+'</p>':''
    return `<section class="${kind}" id="${anchor}" data-translation="${translation}">
      <h2${step?` data-stage="${step}"`:''}>${bookmarks(aliases)}<a href="#${anchor}">${escape(title)}</a></h2>
      ${intro}${items.map(item=>article(item,kind==='notes')).join('\n')}</section>`
  }
  const index=groups.map(({anchor,title,step})=>
    `<a href="#${anchor}"${step?` data-stage="${step}"`:''}>${escape(title)}</a>`).join('\n')
  return template
    .replace(/{{([^|]+)\|([^}]+)}}/g,(_,en,de)=>t(en,de))
    .replaceAll('@name',()=>escape(name))
    .replace('@status',()=>escape(status))
    .replace('@tagline',()=>escape(tagline))
    .replace('@groupLinks',()=>index)
    .replace('@catalog',()=>groups.map(group=>section(group,'group')).join('\n'))
    .replace('@cycle',()=>section(cycle,'guide-cycle'))
    .replace('@notes',()=>section(notes,'notes'))
}
