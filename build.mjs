import {copyFileSync, mkdirSync, readFileSync, watch, writeFileSync} from 'node:fs'
import {createServer} from 'node:http'
import {createHash} from 'node:crypto'
import {buildSync} from 'esbuild'
import {marked} from 'marked'
import sirv from 'sirv'

const preview = process.argv.includes('--watch')
const dir = preview ? '.preview' : 'dist'
const read = file => readFileSync(file, 'utf8')
const write = (file, data) => writeFileSync(dir+'/'+file, data)
const slug = title => title.toLowerCase().replace(/[^a-z0-9\s]/g,'').trim().split(/\s+/).join('-')

function hierarchy(de) {
  const recipe = `<div class="recipe">
    <div class="tools">${de?'Kochbuch':'Cookbook'}<span>${de?'Drucken':'Print'}</span></div>
    <strong>${de?'Zitronenkuchen':'Lemon cake'}</strong>
    ${de?'2 Zitronen':'2 lemons'}<em>${de?'Nur die Schale':'Zest only'}</em>
    ${de?'150 g Zucker':'150 g sugar'}
  </div>`
  return `<div class="compare">
    <div class="before"><small>${de?'Vorher':'Before'}</small>${recipe}</div>
    <div><small>${de?'Nachher':'After'}</small>${recipe}</div>
  </div>`
}

// Keep links to groups from the first edition working after regrouping.
const formerGroup = {
  'get-to-the-work':'finding-the-work', 'direkt-zur-arbeit':'zur-arbeit-finden',
  'make-a-change':'shaping-an-action', 'etwas-aendern':'eine-handlung-gestalten',
  'follow-the-result':'understanding-consequences', 'das-ergebnis-verstehen':'folgen-verstehen',
  'work-together':'growing-together', 'zusammenarbeiten':'gemeinsam-wachsen'
}

function guide(source, german) {
  const [intro,...sections] = source.split('\n## ')
  const ids = new Set()
  const t=(en,de)=>german?de:en
  const parts=sections.map((section,i)=>{
    const [head,...articles] = section.split('\n### ')
    const [title,...lead] = head.split('\n')
    const id = slug(title.replaceAll('ö','oe').replaceAll('ä','ae'))
    const group=i===0?'guide-cycle':i===sections.length-1?'notes':'group'
    const content = articles.map(article=>{
      const [name,...lines] = article.split('\n')
      const base = slug(name)
      const key = ids.has(base) ? base+"-2" : base
      if(ids.has(key))throw Error('Duplicate guide link: '+key)
      ids.add(key)
      const copy=marked.parse(lines.join('\n'))
        .replace(/<!-- example (\w+) -->\s*<blockquote>/g,
          (_,key)=>`<blockquote data-example="${key}">`)
        .replace(/<!-- try (\w+) ([1-6]) -->/g,
        (_,scene,step)=>`<a class="try" href="#try-${scene}-${step}">${t('Try it','Ausprobieren')} ↑</a>`)
      const example=copy.match(/<blockquote data-example="(\w+)">/)?.[1]
      const compare=example?`<a class="revisit" href="#before-${example}">${t('See before and after','Vorher und nachher ansehen')} ↑</a>`:''
      if(group==='notes')return `<article id="${key}"><h3><a href="#${key}">${name}</a></h3>${copy}</article>`
      return `<article id="${key}">
        <details><summary><h3>${name}</h3></summary>
        <div class="advice">${copy}
        ${compare}<a class="permalink" href="#${key}">${t('Link to this section','Link zu diesem Abschnitt')}</a></div>
        </details></article>`
    }).join('\n')
    const alias=formerGroup[id]?` id="${formerGroup[id]}"`:''
    return `<section class="${group}" id="${id}">
      <h2${alias}><a href="#${id}">${title}</a></h2>
      ${marked.parse(lead.join('\n'))}${content}</section>`
  })
  const cycle=parts.shift(), notes=parts.pop()
  return read('src/page.html')
    .replace(/{{([^|]+)\|([^}]+)}}/g,(_,en,de)=>t(en,de))
    .replace('@tagline',intro.split('\n')[2])
    .replace('@catalog',()=>parts.join('\n').replace('<!-- hierarchy -->',hierarchy(german)))
    .replace('@cycle',()=>cycle)
    .replace('@notes',()=>notes)
}

function build(){
  mkdirSync(dir,{recursive:true})
  buildSync({entryPoints:['src/Order.jsx'],outfile:dir+'/order.js',bundle:true,jsx:'automatic',minify:true,legalComments:'inline'})
  const hash=createHash('sha256').update(readFileSync(dir+'/order.js')).digest('hex').slice(0,12)
  const version = String(Date.now())
  const refresh = preview ? `<script>
    setInterval(async()=>{
      if(document.hidden)return
      try {
        const r=await fetch('./version',{cache:'no-store'})
        if(r.ok && await r.text()!=='${version}') location.reload()
      } catch {}
    },1200)
  </script>` : ''
  for(const [file,out] of [['guide.md','index.html'],['guide.de.md','de.html']]){
    const source=read(file)
    write(file,source)
    write(out,guide(source,out==='de.html').replace('@bundle',hash).replace('<!--reload-->',refresh))
  }
  copyFileSync('src/favicon.svg',dir+'/favicon.svg')
  copyFileSync('node_modules/@ui-sdk/react/LICENSE',dir+'/ui-sdk-license.txt')
  copyFileSync('node_modules/react/LICENSE',dir+'/react-license.txt')
  if(!preview)write('.nojekyll','')
  if(preview)write('version',version)
}
build()
if(preview){
  const port = Number(process.env.PQX_PORT || 8080)
  createServer(sirv(dir,{dev:true})).listen(port,'127.0.0.1',()=>console.log('Serving pqx on port',port))
  let timer
  for(const path of ['.','src'])watch(path,(_,file)=>{
    if(!file?.match(/\.(md|jsx|mjs|html|svg)$/))return
    clearTimeout(timer)
    timer=setTimeout(()=>{try{build()}catch(error){console.error(error)}},80)
  })
}
