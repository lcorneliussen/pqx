// The range lives entirely in the article. Only an explicit “Try it” link opens the order.
function prepareComparison(block){
 const slider=block.querySelector('.wipe')
 const button=block.querySelector('.flip')
 const notes=block.querySelectorAll('.proof-note')
 const before=notes[0].querySelector('b').textContent
 const after=notes[1].querySelector('b').textContent
 const article=block.closest('details')
 const picture=block.querySelector('.before-scene')
 let manual=false
 let start
 let touch

 function show(value,source){
   const fixed=value>=50
   const note=notes[Number(fixed)]
   slider.value=value
   block.classList.toggle('swiping',source==='button')
   block.classList.toggle('following',source==='scroll')
   block.classList.toggle('revealed',source==='scroll'&&value===100)
   block.classList.toggle('fixed',fixed)
   slider.parentElement.style.setProperty('--reveal',value+'%')
   slider.setAttribute('aria-valuetext',value===0?before:value===100?after:value+'% '+after)
   slider.setAttribute('aria-describedby',note.id)
   button.setAttribute('aria-describedby',note.id)
   for(const node of notes)node.setAttribute('aria-hidden',node!==note)
 }
 function keepLink(){
   const hash='#'+notes[Number(slider.valueAsNumber>=50)].id
   if(location.hash!==hash)history.replaceState(history.state,'',hash)
 }

 // Start with the problem even when a link opens the example halfway up the screen.
 function begin(){
   if(document.readyState!=='complete'||!article.open||manual)return
   if(slider.valueAsNumber)show(0)
   start=picture.getBoundingClientRect().top-12
 }
 function open(value){
   manual=value===100
   show(value)
   begin()
 }
 function follow(){
   if(!article.open||manual||touch||block.matches(':focus-within'))return
   const box=picture.getBoundingClientRect()
   if(box.top>=innerHeight){
     start=undefined
     if(slider.valueAsNumber!==0)show(0)
     return
   }
   if(box.bottom<=0&&slider.valueAsNumber===100)return
   const from=Math.min(start??Infinity,innerHeight*.51)
   const to=Math.min(from-112,innerHeight*.13)
   const progress=Math.max(0,Math.min(1,(from-box.top)/(from-to)))
   const value=Math.round(100*progress*progress*(3-2*progress))
   if(slider.valueAsNumber!==value)show(value,'scroll')
 }
 article.addEventListener('toggle',begin)

 // A native range can jump to the finger on touchstart, even on a vertical scroll.
 // Wait for a horizontal drag or a tap before taking over from scrolling.
 slider.onpointerdown=e=>{
   if(e.pointerType==='touch')touch={x:e.clientX,y:e.clientY,value:slider.valueAsNumber}
   else manual=true
 }
 slider.onpointermove=e=>{
   if(!touch||touch.dragging)return
   const dx=Math.abs(e.clientX-touch.x)
   if(dx>5&&dx>Math.abs(e.clientY-touch.y))touch.dragging=true
 }
 slider.onpointercancel=slider.ontouchcancel=()=>{
   if(!touch)return
   show(touch.value)
   touch=null
 }
 slider.ontouchend=()=>{
   if(!touch)return
   manual=true
   show(slider.valueAsNumber)
   keepLink()
   touch=null
 }
 slider.oninput=()=>{
   if(touch&&!touch.dragging)return
   manual=true
   show(slider.valueAsNumber)
 }
 slider.onchange=()=>{
   if(manual&&!touch)keepLink()
 }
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

const comparisons=new Map()
for(const block of document.querySelectorAll('[data-example]')){
 comparisons.set(block.dataset.example,prepareComparison(block))
}

const still=matchMedia('(prefers-reduced-motion: reduce)')
let compareFrame
window.addEventListener('scroll',()=>{
 if(still.matches||compareFrame||window.visualViewport?.scale>1)return
 compareFrame=requestAnimationFrame(()=>{
   compareFrame=null
   for(const comparison of comparisons.values())comparison.follow()
 })
},{passive:true})
