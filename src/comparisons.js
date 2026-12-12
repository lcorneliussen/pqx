// The range lives entirely in the article. Only an explicit “Try it” link opens the order.
function prepareComparison(block){
 const slider=block.querySelector('.wipe')
 const button=block.querySelector('.flip')
 const notes=block.querySelectorAll('.proof-note')
 const before=notes[0].querySelector('b').textContent
 const after=notes[1].querySelector('b').textContent

 function show(value,animate=false){
   const fixed=value>=50
   const note=notes[Number(fixed)]
   slider.value=value
   block.classList.toggle('swiping',animate)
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

 // A native range can jump to the finger on touchstart, even on a vertical scroll.
 // Wait for a horizontal drag or a tap before revealing the other side.
 let touch
 slider.onpointerdown=e=>{
   if(e.pointerType==='touch')touch={x:e.clientX,y:e.clientY,value:slider.valueAsNumber}
 }
 slider.onpointermove=e=>{
   if(!touch||touch.dragging)return
   const dx=Math.abs(e.clientX-touch.x)
   if(dx>5&&dx>Math.abs(e.clientY-touch.y))touch.dragging=true
 }
 slider.onpointercancel=()=>{
   if(!touch)return
   show(touch.value)
   touch.cancelled=true
 }
 slider.ontouchend=slider.ontouchcancel=()=>{
   if(!touch)return
   show(touch.cancelled?touch.value:slider.valueAsNumber)
   if(!touch.cancelled)keepLink()
   touch=null
 }
 slider.oninput=()=>{
   if(!touch||touch.dragging)show(slider.valueAsNumber)
 }
 slider.onchange=e=>{
   if(!touch&&e.target.matches(':focus'))keepLink()
 }
 button.onclick=()=>{
   show(slider.valueAsNumber>=50?0:100,true)
   keepLink()
 }
 show(0)
 block.classList.add('interactive')
 button.hidden=slider.hidden=block.querySelector('.proof-bar').hidden=false
 return show
}
const comparisons=new Map()
for(const block of document.querySelectorAll('[data-example]')){
 comparisons.set(block.dataset.example,prepareComparison(block))
}
