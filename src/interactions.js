// Treat each comparison as a self-contained example. It never writes to the order.
function prepareInteraction(block){
 const sides=[...block.querySelectorAll('.proof-scene[inert]')]
 if(!sides.length)return ()=>{}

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
 return value=>{
   const side=value===100?'after':value===0?'before':'partial'
   if(side===lastSide)return
   lastSide=side
   block.removeAttribute('data-interactive')
   for(const scene of sides){
     const active=scene.classList.contains(side+'-scene')
     scene.inert=!active
     scene.setAttribute('aria-hidden',!active)
     if(active)block.dataset.interactive=side
   }
 }
}
