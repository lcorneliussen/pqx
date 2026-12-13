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
  return Object.fromEntries(Object.entries(value).map(([name,item])=>[name,translate(item,lang)]))
}

export function editions(source){
  const canonical=parse(source)
  return ['en','de'].map(lang=>{
    const edition=translate(canonical,lang)
    const {cycle,groups,notes}=edition
    const anchors=new Set()
    const ids=new Set()
    if(cycle.items.length!==6)throw Error('The cycle needs six stages')
    for(const section of [cycle,...groups,notes]){
      for(const entry of [section,...section.items]){
        const {anchor,title,comparison}=entry
        if(!title||!anchor||!/^[a-z0-9-]+$/.test(anchor)||anchors.has(anchor))throw Error('Invalid guide anchor: '+anchor)
        anchors.add(anchor)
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

function recipeHtml(recipe,t){
  const {app,print,title,lemons,note,sugar,prompt}=recipe
  const layout=`<div class="recipe">
    <div class="tools">${escape(app)}<span>${escape(print)}</span></div>
    <strong>${escape(title)}</strong>
    ${escape(lemons)}<em>${escape(note)}</em>
    ${escape(sugar)}
  </div>`
  return `<div class="compare">
    <div class="before"><small>${t('Before','Vorher')}</small>${layout}</div>
    <div><small>${t('After','Nachher')}</small>${layout}</div>
  </div>`+marked.parse(prompt)
}

function recipeMarkdown(recipe,t){
  const {app,print,title,lemons,note,sugar,prompt}=recipe
  const bar=app+'          '+print
  const layout=lines=>['```text',...lines,'```'].join('\n')
  return [
    '**'+t('Before','Vorher')+'**',
    layout([bar,'─'.repeat(bar.length),title,'',lemons,note,sugar]),
    '**'+t('After','Nachher')+'**',
    layout([bar,'',title,lemons,'  '+note,sugar]),
    prompt
  ].join('\n\n')
}

export function markdown({name,tagline,description,cycle,groups,notes,url,t}){
  const parts=['# '+name,tagline,description]
  const link=(label,hash='')=>'['+label+']('+url+hash+')'
  for(const section of [cycle,...groups,notes]){
    parts.push('## '+section.title)
    if(section.intro)parts.push(section.intro)
    if(section===cycle)parts.push(link(t('Try the print order','Druckauftrag ausprobieren')))
    for(const {title,text,recipe,comparison,try:action} of section.items){
      parts.push('### '+title,text)
      if(recipe)parts.push(recipeMarkdown(recipe,t))
      if(comparison){
        const {title,id,before,after}=comparison
        parts.push([
          '> **'+title+'**',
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

// Keep incoming links to groups from the first edition working after regrouping.
const formerGroup = {
  'get-to-the-work':'finding-the-work', 'direkt-zur-arbeit':'zur-arbeit-finden',
  'make-a-change':'shaping-an-action', 'etwas-aendern':'eine-handlung-gestalten',
  'follow-the-result':'understanding-consequences', 'das-ergebnis-verstehen':'folgen-verstehen',
  'work-together':'growing-together', 'zusammenarbeiten':'gemeinsam-wachsen'
}

export function html({name,status,tagline,cycle,groups,notes,t},template){
  const principles=groups.flatMap(group=>group.items)
  const nextId=new Map(principles.map((item,i)=>[item.anchor,principles[i+1]?.comparison.id]))
  function article({anchor,title,text,recipe,comparison,try:action},note){
    const heading=escape(title)
    let copy=marked.parse(text)
    if(note)return `<article id="${anchor}"><h3><a href="#${anchor}">${heading}</a></h3>${copy}</article>`
    if(recipe)copy+=recipeHtml(recipe,t)
    const trial=action?`<a class="try" href="${target(action)}">${t('Try it','Ausprobieren')} ↑</a>`:''
    if(comparison)copy=compare(comparison,t)+copy
    if(action){
      const hint=action.hint?marked.parseInline(action.hint)+' ':''
      copy+=`<p>${hint}${trial}</p>\n`
    }
    const next=nextId.get(anchor)
    const forward=next?`<a class="next-principle" href="#before-${next}">${t('Next principle','Nächstes Prinzip')} ↓</a>`:''
    return `<article id="${anchor}">
        <details open><summary><h3>${heading}</h3></summary>
        <div class="advice">${copy}
        <div class="principle-links">
          <a class="permalink" href="#${anchor}">${t('Link to this section','Link zu diesem Abschnitt')}</a>${forward}
        </div></div>
        </details></article>`
  }
  function section({anchor,title,intro,items},kind){
    const alias=formerGroup[anchor]?` id="${formerGroup[anchor]}"`:''
    return `<section class="${kind}" id="${anchor}">
      <h2${alias}><a href="#${anchor}">${escape(title)}</a></h2>
      ${intro?marked.parse(intro):''}${items.map(item=>article(item,kind==='notes')).join('\n')}</section>`
  }
  return template
    .replace(/{{([^|]+)\|([^}]+)}}/g,(_,en,de)=>t(en,de))
    .replaceAll('@name',()=>escape(name))
    .replace('@status',()=>escape(status))
    .replace('@tagline',()=>escape(tagline))
    .replace('@catalog',()=>groups.map(group=>section(group,'group')).join('\n'))
    .replace('@cycle',()=>section(cycle,'guide-cycle'))
    .replace('@notes',()=>section(notes,'notes'))
}
