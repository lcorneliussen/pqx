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
    const {cycle,groups,notes,foundations}=edition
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
    foundations.links=groups.flatMap(group=>group.items).filter(item=>item.foundation)
    for(const section of [cycle,...groups,foundations,notes]){
      for(const entry of [section,...(section.items??[])]){
        const {anchor,title,comparison}=entry
        entry.aliases=[].concat(edition.formerAnchors?.[anchor]??[])
        for(const id of [anchor,...entry.aliases]){
          if(!title||!id||!/^[a-z0-9-]+$/.test(id)||anchors.has(id))throw Error('Invalid guide anchor: '+id)
          anchors.add(id)
        }
        if(comparison){
          if(!/^[a-z]+$/.test(comparison.id)||ids.has(comparison.id))throw Error('Invalid example: '+comparison.id)
          ids.add(comparison.id)
          if(comparison.formerId){
            if(!/^[a-z]+$/.test(comparison.formerId)||ids.has(comparison.formerId))throw Error('Invalid former example')
            ids.add(comparison.formerId)
          }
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

export function markdown({name,tagline,description,cycle,groups,foundations,notes,url,t}){
  const parts=['# '+name,tagline,description]
  const link=(label,hash='')=>'['+label+']('+url+hash+')'
  const sections=[...groups.filter(g=>!g.appendix),foundations,...groups.filter(g=>g.appendix)]
  for(const section of [cycle,...sections,notes]){
    if(section===groups[0]){
      parts.push('**'+link(t('Principles','Prinzipien'),'#principles')+'**\n\n'+
        sections.map(({anchor,title,step})=>link((step?step+' ':'')+title,'#'+anchor)).join(' · '))
    }
    parts.push('## '+link(section.title,'#'+section.anchor))
    if(section===foundations){
      parts.push(foundations.links.map(({anchor,title,foundation})=>'- '+foundation+' → '+link(title,'#'+anchor)).join('\n'))
    }
    if(section.appendix)parts.push(section.intro)
    if(section===cycle){
      parts.push(cycle.intro.map(({step,words})=>link(words,'#'+cycle.items[step-1].anchor)).join(' '))
      parts.push(link(t('Try the print order','Druckauftrag ausprobieren')))
    }
    for(const {anchor,title,text,comparison,try:action} of section.items){
      parts.push('### '+link(title,'#'+anchor),text)
      if(comparison){
        const {title,id,before,after}=comparison
        parts.push([
          '> '+link(title,'#before-'+id),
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

export function html({name,status,tagline,cycle,groups,foundations,notes,t},template){
  const principles=groups.flatMap(group=>group.items)
  const nextId=new Map(principles.map((item,i)=>[item.anchor,principles[i+1]?.anchor]))
  const bookmarks=aliases=>aliases.map(id=>`<span id="${id}"></span>`).join('')
  function article({anchor,translation,aliases,title,text,comparison,try:action},note){
    const heading=`<h3>${bookmarks(aliases)}<a class="permalink" href="#${anchor}">${escape(title)}</a></h3>`
    const copy=marked.parse(text)
    const hint=action?.hint?marked.parseInline(action.hint)+' ':''
    const trial=action?`<p class="trial">${hint}<a class="try" href="${target(action)}">${t('Try it','Ausprobieren')} ↑</a></p>`:''
    const illustration=comparison?`<div class="illustration">${compare(comparison,t)}${trial}</div>`:''
    const next=nextId.get(anchor)
    const forward=next?`<a class="next-principle" href="#${next}">${t('Next principle','Nächstes Prinzip')} ↓</a>`:''
    return `<article id="${anchor}" data-translation="${translation}">
        ${heading}
        ${note?copy:`<div class="advice">${copy}</div>${illustration}${forward}`}
      </article>`
  }
  function section({anchor,translation,aliases,title,items,step,links,intro:lead},kind){
    const intro=kind==='guide-cycle'?'<p>'+cycle.intro.map(({step,words})=>
      `<a data-step="${step}" href="#${items[step-1].anchor}">${escape(words)}</a>`).join(' ')+'</p>':lead?marked.parse(lead):''
    const index=links?'<dl>'+links.map(({anchor,title,foundation})=>
      `<div><dt>${escape(foundation)}</dt><dd><a href="#${anchor}">${escape(title)}</a></dd></div>`
    ).join('\n')+'</dl>':''
    const body=items.map(item=>article(item,kind==='notes')).join('\n')
    return `<section class="${kind}" id="${anchor}" data-translation="${translation}">
      <h2${step?` data-stage="${step}"`:''}>${bookmarks(aliases)}<a href="#${anchor}">${escape(title)}</a></h2>
      ${intro}${index}${body}</section>`
  }
  const stages=groups.filter(g=>g.step).map(({anchor,title,step})=>
    `<li><a href="#${anchor}" data-stage="${step}"><span>${step}</span> <b>${escape(title)}</b></a></li>`).join('\n')
  const main=groups.filter(g=>!g.appendix)
  const closing=groups.filter(g=>g.appendix)
  const topics=[...main,foundations,...closing].filter(g=>!g.step).map(({anchor,title,short})=>
    `<a href="#${anchor}">${escape(short||title)}</a>`).join('\n')
  return template
    .replace(/{{([^|]+)\|([^}]+)}}/g,(_,en,de)=>t(en,de))
    .replaceAll('@name',()=>escape(name))
    .replace('@status',()=>escape(status))
    .replace('@tagline',()=>escape(tagline))
    .replace('@stageLinks',()=>stages)
    .replace('@topicLinks',()=>topics)
    .replace('@catalog',()=>main.map(group=>section(group,'group')).join('\n'))
    .replace('@closing',()=>closing.map(group=>section(group,'group appendix')).join('\n'))
    .replace('@foundations',()=>section(foundations,'foundations'))
    .replace('@cycle',()=>section(cycle,'guide-cycle'))
    .replace('@notes',()=>section(notes,'notes'))
}
