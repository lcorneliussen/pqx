import {prepareInteraction} from './interactions.js'
export {trackReading} from './reading.js'

// The range lives entirely in the article. Only an explicit “Try it” link opens the order.
function prepareComparison(block){
 const slider=block.querySelector('.wipe')
 const surface=slider.parentElement
 const button=block.querySelector('.flip')
 const notes=block.querySelectorAll('.proof-note')
 const before=notes[0].querySelector('b').textContent
 const after=notes[1].querySelector('b').textContent
 const link=block.querySelector('.permalink')
 const picture=block.querySelector('.before-scene')
 const interact=prepareInteraction(block)
 let position=0
 let manual=false
 let start
 let touch

 function show(value,source){
   position=value
   interact(value,source)
   const fixed=value>=50
   const note=notes[Number(fixed)]
   if(link.hash!=='#'+note.id)link.setAttribute('href','#'+note.id)
   slider.value=value
   block.classList.toggle('swiping',source==='button')
   block.classList.toggle('fixed',fixed)
   surface.parentElement.style.setProperty('--reveal',value+'%')
   slider.setAttribute('aria-valuetext',value===0?before:value===100?after:slider.value+'% '+after)
   slider.setAttribute('aria-describedby',note.id)
   button.setAttribute('aria-describedby',note.id)
   for(const node of notes)node.setAttribute('aria-hidden',node!==note)
 }
 function keepLink(){
   const hash=link.hash
   if(location.hash!==hash)history.replaceState(history.state,'',hash)
 }

 // Include the principle when it fits. On a phone its text can fill a screen
 // on its own, so a link to the comparison needs to reach the example itself.
 function alignCaptions(){
   const entry=block.closest('article')
   const margin=parseFloat(getComputedStyle(entry).scrollMarginTop)
   const start=entry.getBoundingClientRect().top
   const box=block.getBoundingClientRect()
   const fits=margin+box.bottom-start<=innerHeight-8
   const offset=fits?start-margin:box.top-parseFloat(getComputedStyle(block).scrollMarginTop)
   const top=notes[0].getBoundingClientRect().top-offset
   for(const note of notes)note.style.scrollMarginTop=top+'px'
 }
 link.addEventListener('click',alignCaptions)

 // Start with the problem even when a link opens the example halfway up the screen.
 function begin(){
   if(document.readyState!=='complete'||manual)return
   if(position)show(0)
   start=picture.getBoundingClientRect().top-12
 }
 function open(value){
   manual=value===100
   show(value)
   alignCaptions()
   notes[Number(value===100)].scrollIntoView()
   begin()
 }
 function follow(budget){
   if(manual||touch||block.matches(':focus-within'))return
   const box=picture.getBoundingClientRect()
   // A link may start halfway through the usual scroll range. Once the reader
   // backs up past that range, the next pass should follow the full distance.
   if(box.top>=innerHeight*.51)start=undefined
   if(box.top>=innerHeight){
     if(position)show(0)
     return
   }
   if(box.bottom<=0){
     if(position!==100)show(100)
     return
   }
   const from=Math.min(start??Infinity,innerHeight*.51)
   const to=Math.min(from-112,innerHeight*.13)
   const progress=Math.max(0,Math.min(1,(from-box.top)/(from-to)))
   // Ordinary motion follows the page exactly. Spread only large wheel
   // steps over several frames, without delaying a change of direction.
   const target=100*progress*progress*(3-2*progress)
   const gap=target-position
   if(!gap)return
   if(Math.abs(gap)<=budget)show(target,'scroll')
   else{
     show(position+Math.sign(gap)*budget,'scroll')
     return true
   }
 }

 // Native range inputs can swallow a pinch. On touch screens let the browser
 // handle zoom and vertical scrolling on the surface around the input.
 const atPointer=e=>{
   const box=picture.getBoundingClientRect()
   return Math.round(100*Math.max(0,Math.min(1,(e.clientX-box.left)/box.width)))
 }
 function cancel(){
   if(touch)show(touch.value)
   touch=null
 }
 surface.onpointerdown=e=>{
   if(e.target===slider){
     manual=true
     return
   }
   if(!e.isPrimary||e.button!==0)return cancel()
   surface.setPointerCapture(e.pointerId)
   touch={id:e.pointerId,x:e.clientX,y:e.clientY,value:position}
 }
 surface.onpointermove=e=>{
   if(touch?.id!==e.pointerId)return
   const dx=Math.abs(e.clientX-touch.x)
   if(dx>5&&dx>Math.abs(e.clientY-touch.y))touch.dragging=true
   if(touch.dragging)show(atPointer(e))
 }
 surface.onpointercancel=cancel
 surface.onpointerup=e=>{
   if(touch?.id===e.pointerId){
     touch=null
     manual=true
     show(atPointer(e))
     slider.focus({preventScroll:true})
     keepLink()
   }else if(e.target===slider&&manual)keepLink()
 }
 slider.oninput=()=>{
   manual=true
   show(slider.valueAsNumber)
 }
 slider.onchange=keepLink
 button.onclick=()=>{
   manual=true
   show(slider.valueAsNumber>=50?0:100,'button')
   keepLink()
 }
 show(0)
 block.classList.add('interactive')
 button.hidden=slider.hidden=block.querySelector('.proof-bar').hidden=false
 return {open,follow,begin}
}

export const comparisons=new Map()
for(const block of document.querySelectorAll('[data-example]')){
 comparisons.set(block.dataset.example,prepareComparison(block))
}

const still=matchMedia('(prefers-reduced-motion: reduce)')
let compareFrame,previousFrame
function followPage(time){
 compareFrame=null
 if(still.matches||window.visualViewport?.scale>1)return
 // One large wheel jump can cross the entire picture. Cap the speed at
 // one width per 260 ms, even on the first frame after a pause.
 const elapsed=previousFrame?Math.min(time-previousFrame,32):1000/60
 const budget=100*elapsed/260
 let moving=false
 for(const comparison of comparisons.values()){
   if(comparison.follow(budget))moving=true
 }
 previousFrame=moving?time:undefined
 if(moving)compareFrame=requestAnimationFrame(followPage)
}
window.addEventListener('scroll',()=>{
 if(!compareFrame)compareFrame=requestAnimationFrame(followPage)
},{passive:true})
