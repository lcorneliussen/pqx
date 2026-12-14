import {prepareIllustratedOrder} from './illustrated-order.js'

// Treat each comparison as a self-contained example. It never writes to the order.
export function prepareInteraction(block){
 const play=prepareGestures(block)
 const sides=[...block.querySelectorAll('.proof-scene[inert]')]

 const list=block.querySelector('.after-scene .gs-list')
 if(list)list.addEventListener('wheel',event=>{
   if(!event.cancelable||event.ctrlKey||event.metaKey||event.shiftKey)return
   const {deltaMode,deltaY,deltaX}=event
   if(!deltaY||Math.abs(deltaX)>Math.abs(deltaY))return
   // Firefox can hold a wheel gesture on a list for several ticks past its end.
   // Consume only ticks that move this list. Leave both boundaries to the page.
   const end=list.scrollHeight-list.clientHeight
   if(deltaY>0?list.scrollTop>=end-.5:list.scrollTop<=0)return
   const unit=deltaMode===1?parseFloat(getComputedStyle(list).lineHeight):deltaMode===2?list.clientHeight:1
   event.preventDefault()
   list.scrollTop+=deltaY*unit
 },{passive:false})

 const notes=block.querySelector('.ex-label[role=checkbox]')
 if(notes){
   notes.onclick=()=>notes.setAttribute('aria-checked',notes.getAttribute('aria-checked')!=='true')
   const alerts=block.querySelector('.ex-alert')
   const label=alerts.querySelector('span')
   alerts.onclick=()=>{
     const on=alerts.getAttribute('aria-checked')!=='true'
     alerts.setAttribute('aria-checked',on)
     label.textContent=on?label.dataset.on:label.dataset.off
   }
   const views=block.querySelectorAll('.ex-pair button')
   for(const button of views)button.onclick=()=>{
     for(const view of views)view.setAttribute('aria-pressed',view===button)
   }
 }

 const options=block.querySelectorAll('[data-scope]')
 for(const option of options){
   const select=()=>{
     for(const item of options)item.setAttribute('aria-pressed',item===option)
     block.querySelectorAll('.after-scene .ex-date').forEach((date,index)=>{
       const moves=index===1||option.dataset.scope==='all'
       date.classList.toggle('ex-selected',moves)
       date.querySelector('b').textContent=moves?'11:00':'10:00'
     })
   }
   option.onclick=select
   option.onpointerenter=event=>{if(event.pointerType==='mouse')select()}
 }
 // While the divider crosses the picture the range owns the whole surface.
 // At either end keep the grip draggable and free the visible controls for use.
 let lastSide
 return (value,source)=>{
   const side=value===100?'after':value===0?'before':'partial'
   if(side===lastSide)return
   lastSide=side
   play(side,source)
   block.removeAttribute('data-interactive')
   for(const scene of sides){
     const active=scene.classList.contains(side+'-scene')
     scene.inert=!active
     scene.setAttribute('aria-hidden',!active)
     if(active)block.dataset.interactive=side
   }
 }
}

function prepareBookmark(block){
 if(block.dataset.example!=='links')return
 const oldName=block.querySelector('.co-rename s').textContent
 const newName=block.querySelector('.co-rename strong').textContent
 const oldSlug=block.querySelector('.co-bookmark .co-address>span').textContent
 const newSlug=block.querySelector('.after-scene .co-location .co-address>span').textContent
 const pictures=block.querySelectorAll('.co-window')
 return cue=>{
   const resolved=cue==='resolved'||cue==='rest'
   for(const picture of pictures){
     const result=picture.querySelector('.co-result')
     const error=picture.querySelector('.co-missing')
     const missing=resolved&&!!error
     const original=cue==='original'
     picture.querySelector('.co-location .co-address>span').textContent=original||cue==='open'||missing?oldSlug:newSlug
     result.querySelector('span').textContent=original?oldName:newName
     result.hidden=missing
     if(error)error.hidden=!missing
   }
 }
}

// A frame gives the delay, the pointer target and the control it reveals.
// Navigate across a label before the previous arrow disappears, then correct the aim.
const gestures={
 links:[[0,'rename','original'],[800,null,'rename'],[630,'bookmark'],[560,null,'open'],[640,null,'resolved'],[540]],
 quiet:[[0,'overview','overview'],[650,'orders'],[490,null,'orders'],[470,'orders'],
   [490,'team'],[490,null,'team'],[420,'orders'],[500,null,'orders'],[470,'orders'],[580]],
 reach:[[0,'start','rest'],[450,'row'],[430,null,'row'],[1250,'number'],[460,null,'number'],[900,'row'],[490,null,'row'],[550]],
 actions:[[0,'start','rest'],[460,'row'],[390,null,'row'],[1250,'total'],[440,null,'total'],[1400]],
 edit:[[0,'start','rest'],[680,'row'],[360,null,'row'],[1250,'start'],[420,null,'rest'],[670]],
 commit:[[0,'row','rest'],[440,'plus'],[510,null,'press'],[140,null,'release'],
   [200,null,'press'],[140,null,'release'],[310,'row'],[1740]],
 saving:[[0,'row','rest'],[440,'plus'],[510,null,'press'],[140,null,'release'],[430,'row'],[1740]]
}

function prepareGestures(block){
 const replay=block.querySelector('.replay')
 if(!replay)return ()=>{}
 const id=block.dataset.example
 const frames=gestures[id]
 const scenes=[...block.querySelectorAll('.proof-scene')]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let visible=false,timer,owned=false
 const links=block.querySelectorAll('.ex-nav button')
 const bookmark=prepareBookmark(block)
 function reveal(cue){
   block.dataset.cue=cue
   bookmark?.(cue)
   for(const link of links)link.setAttribute('aria-pressed',link.dataset.find===cue)
 }
 function point(target){
   for(const scene of scenes){
     const pointer=scene.querySelector('.ex-pointer')
     const items={start:'.ex-top,.ex-field',row:'.ex-stack',number:'.ex-quantity b',total:'.ex-total',plus:'.ex-plus'}
     const hit=scene.querySelector('[data-target="'+target+'"]')||scene.querySelector(items[target]||'[data-find="'+target+'"] span')
     const box=hit.getBoundingClientRect(),host=pointer.parentNode.getBoundingClientRect()
     const press=target==='plus'
     pointer.style.setProperty('--point-x',box.left-host.left+box.width*(press ? .59 : .55)+'px')
     pointer.style.setProperty('--point-y',box.top-host.top+box.height*(press ? .36 : .65)+'px')
   }
 }
 function stop(){
   clearTimeout(timer)
   block.removeAttribute('data-playing')
 }
 function rest(){
   stop()
   reveal(id==='quiet'?'overview':bookmark?'rest':'row')
 }
 function run(){
   stop()
   owned=false
   if(block.hasAttribute('data-sent')){reveal('total');return}
   for(const node of block.querySelectorAll('.co-page[aria-live]'))node.removeAttribute('aria-live')
   order?.start()
   let index=0
   function next(){
     const [,target,cue]=frames[index++]
     if(cue)reveal(cue)
     if(cue==='press')order.change(1)
     if(target)point(target)
     if(index===frames.length){stop();return}
     block.dataset.playing=String(index)
     timer=setTimeout(next,frames[index][0])
   }
   next()
 }
 function take(cue){
   stop()
   owned=true
   reveal(cue)
 }
 for(const button of block.querySelectorAll('.co-bookmark')){
   button.onclick=()=>{
     const output=button.closest('.co-window').querySelector('.co-page')
     output.setAttribute('aria-live','polite')
     take('open')
     timer=setTimeout(()=>reveal('resolved'),640)
   }
 }
 for(const hit of block.querySelectorAll('[data-find]')){
   const select=()=>take(hit.dataset.find)
   hit.onfocus=hit.onclick=select
   hit.onpointerenter=event=>{if(event.pointerType==='mouse')select()}
 }
 for(const zone of block.querySelectorAll('.ex-product,.ex-bottom')){
   function leave(){
     // WebKit can blur a hidden + after the total already revealed its action.
     // Only dismiss the controls owned by the row we actually left.
     const cues=zone.matches('.ex-product')?['row','number']:['total']
     if(cues.includes(block.dataset.cue))reveal('rest')
   }
   zone.onpointerleave=event=>{
     if(owned&&event.pointerType==='mouse'&&!zone.querySelector(':focus-visible'))leave()
   }
   zone.onfocusout=event=>{
     if(!zone.contains(event.relatedTarget)&&!zone.matches(':hover'))leave()
   }
 }
 const order=prepareIllustratedOrder(block,take)
 rest()
 replay.hidden=false
 replay.onclick=()=>{
   order?.reset()
   run()
 }
 reduced.addEventListener('change',()=>reduced.matches?rest():visible&&run())
 new IntersectionObserver(entries=>{
   // Opening a fragment can cross both thresholds before the first callback.
   const entry=entries.at(-1)
   if(entry.intersectionRatio>=.6&&!visible){
     visible=true
     if(!owned&&!reduced.matches)run()
   }
   if(!entry.isIntersecting&&visible){
     visible=false
     stop()
     if(bookmark)reveal('rest')
   }
 },{threshold:[0,.6]}).observe(scenes[0])

 return (side,source)=>{
   if(side==='partial'||reduced.matches)return
   if((source==='button'||visible)&&!block.querySelector('.proof-scene:focus-within'))run()
 }
}
