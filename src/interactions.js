import {needsApproval,valid} from './order.mjs'

// Treat each comparison as a self-contained example. It never writes to the order.
export function prepareInteraction(block){
 const play=prepareGestures(block)
 const sides=[...block.querySelectorAll('.proof-scene[inert]')]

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

// A frame gives the delay, the pointer target and the control it reveals.
// Navigate across a label before the previous arrow disappears, then correct the aim.
const gestures={
 quiet:[[0,'overview','overview'],[650,'orders'],[490,null,'orders'],[470,'orders'],
   [490,'team'],[490,null,'team'],[420,'orders'],[500,null,'orders'],[470,'orders'],[580]],
 reach:[[0,'start','rest'],[450,'row'],[430,null,'row'],[1250,'number'],[460,null,'number'],[900,'row'],[490,null,'row'],[550]],
 actions:[[0,'start','rest'],[460,'row'],[390,null,'row'],[1250,'total'],[440,null,'total'],[1400]],
 edit:[[0,'start','rest'],[680,'row'],[360,null,'row'],[1250,'start'],[420,null,'rest'],[670]]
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
 function reveal(cue){
   block.dataset.cue=cue
   for(const link of links)link.setAttribute('aria-pressed',link.dataset.find===cue)
 }
 function point(target){
   for(const scene of scenes){
     const pointer=scene.querySelector('.ex-pointer')
     const items={start:'.ex-top,.ex-field',row:'.ex-stack',number:'.ex-quantity b',total:'.ex-total'}
     const hit=scene.querySelector('[data-target="'+target+'"]')||scene.querySelector(items[target]||'[data-find="'+target+'"] span')
     const box=hit.getBoundingClientRect(),host=pointer.parentNode.getBoundingClientRect()
     pointer.style.setProperty('--point-x',box.left-host.left+box.width*.55+'px')
     pointer.style.setProperty('--point-y',box.top-host.top+box.height*.65+'px')
   }
 }
 function stop(){
   clearTimeout(timer)
   block.removeAttribute('data-playing')
 }
 function rest(){
   stop()
   reveal(id==='quiet'?'overview':'row')
 }
 function run(){
   stop()
   owned=false
   if(block.hasAttribute('data-sent')){reveal('total');return}
   let index=0
   function next(){
     const [,target,cue]=frames[index++]
     if(cue)reveal(cue)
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
 for(const hit of block.querySelectorAll('[data-find]')){
   const select=()=>take(hit.dataset.find)
   hit.onfocus=hit.onclick=select
   hit.onpointerenter=event=>{if(event.pointerType==='mouse')select()}
 }
 for(const zone of block.querySelectorAll('.ex-product,.ex-bottom')){
   zone.onpointerleave=event=>{
     if(owned&&event.pointerType==='mouse'&&id!=='quiet'&&!zone.querySelector(':focus-visible'))reveal('rest')
   }
   zone.onfocusout=event=>{
     if(!zone.contains(event.relatedTarget)&&!zone.matches(':hover'))reveal('rest')
   }
 }
 const german=document.documentElement.lang==='de'
 const t=(en,de)=>german?de:en
 const send=block.querySelector('.ex-send')
 const countNow=()=>Number(block.querySelector('.ex-quantity b').textContent)
 const formCount=block.querySelector('[data-target=row]')
 const formStatus=block.querySelector('[data-target=total]')?.firstChild
 function paintStatus(){
   if(!send)return
   const approval=needsApproval(countNow())
   const sent=block.hasAttribute('data-sent')
   const primary=approval?t('Request approval','Freigabe anfragen'):send.dataset.send
   const reverse=approval?t('Withdraw request','Zurückziehen'):send.dataset.cancel
   const result=approval?t('Awaiting approval','Wartet auf Freigabe'):t('In print queue','Druck vorgemerkt')
   const status=sent?result:t('Draft','Entwurf')
   send.textContent=sent?reverse:primary
   block.querySelector('.after-scene .ex-top b').textContent=status
   formStatus.nodeValue=status
 }
 for(const button of block.querySelectorAll('[data-step]')){
   button.onfocus=()=>take('number')
   button.onclick=()=>{
     take('number')
     const count=countNow()+Number(button.dataset.step)
     if(!valid(count))return
     if(formCount)formCount.textContent=count
     for(const quantity of block.querySelectorAll('.ex-quantity b'))quantity.textContent=count
     for(const total of block.querySelectorAll('.ex-total'))total.textContent=t('€'+count*50,count*50+' €')
     for(const step of block.querySelectorAll('[data-step]')){
       step.setAttribute('aria-disabled',!valid(count+Number(step.dataset.step)))
     }
     paintStatus()
   }
 }
 if(send){
   send.onfocus=()=>take('total')
   send.onclick=()=>{
     take('total')
     block.toggleAttribute('data-sent')
     paintStatus()
   }
 }
 rest()
 replay.hidden=false
 replay.onclick=()=>{
   if(block.hasAttribute('data-sent')){
     block.removeAttribute('data-sent')
     paintStatus()
   }
   run()
 }
 reduced.addEventListener('change',()=>reduced.matches?rest():visible&&run())
 new IntersectionObserver(([entry])=>{
   if(entry.intersectionRatio>=.6&&!visible){
     visible=true
     if(!owned&&!reduced.matches)run()
   }
   if(!entry.isIntersecting&&visible){
     visible=false
     stop()
   }
 },{threshold:[0,.6]}).observe(scenes[0])

 return (side,source)=>{
   if(side==='partial'||reduced.matches)return
   if((source==='button'||visible)&&!block.querySelector('.proof-scene:focus-within'))run()
 }
}
