import {copyFileSync, existsSync, mkdirSync, readFileSync, watch, writeFileSync} from 'node:fs'
import {createServer} from 'node:http'
import {createHash} from 'node:crypto'
import {buildSync} from 'esbuild'
import {editions, html, markdown} from './src/content.mjs'
import sirv from 'sirv'

const preview = process.argv.includes('--watch')
const dir = preview ? '.preview' : 'dist'
const read = file => readFileSync(file, 'utf8')
const write = (file, data) => writeFileSync(dir+'/'+file, data)

function build(){
  const guides=editions(read('content/guide.yaml'))
  const styles=['comparisons','order-scenes','getting-started','collaboration']
  const examples=buildSync({entryPoints:['src/comparisons.js'],bundle:true,format:'iife',
    globalName:'catalog',write:false,minify:true}).outputFiles[0].text
  const template=read('src/page.html')
    .replace('@proofStyles',()=>styles.map(name=>read('src/'+name+'.css')).join('\n'))
    .replace('@proofScript',()=>examples)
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
  for(const guide of guides){
    const text=markdown(guide)
    const page=html(guide,template).replace('@bundle',hash).replace('<!--reload-->',refresh)
    // Keep a readable export in the checkout for people and agents without Node.
    if(!existsSync(guide.download)||read(guide.download)!==text)writeFileSync(guide.download,text)
    write(guide.download,text)
    write(guide.file,page)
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
  for(const path of ['content','src'])watch(path,(_,file)=>{
    if(!file?.match(/\.(yaml|jsx|mjs|js|css|html|svg)$/))return
    clearTimeout(timer)
    timer=setTimeout(()=>{try{build()}catch(error){console.error(error)}},80)
  })
}
