import {useEffect,useEffectEvent} from 'react'

// Follow the reader's own zoom. The browser keeps control of the gesture.
// Save the midpoint before the viewport moves or stops sending touch events.
export function useOrderZoom(stage, inspect){
 const reveal=useEffectEvent(inspect)
 useEffect(()=>{
   const viewport=window.visualViewport
   const order=stage.current.querySelector('#order')
   let pinch
   const distance=([a,b])=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
   function start({touches}){
     pinch=null
     if(touches.length!==2)return
     const [a,b]=touches
     const x=(a.clientX+b.clientX)/2, y=(a.clientY+b.clientY)/2
     for(const [id,key] of [['product','quantity'],['sum','send']]){
       const box=order.querySelector('#'+id).getBoundingClientRect()
       if(x>=box.left&&x<=box.right&&y>=box.top&&y<=box.bottom){
         pinch={key,distance:distance(touches),scale:viewport?.scale}
         return
       }
     }
   }
   function zoom(e){
     if(!pinch)return
     if(viewport?.scale>pinch.scale*1.03||
       (e.touches?.length===2&&distance(e.touches)>pinch.distance+10)){
       reveal(pinch.key)
       pinch=null
     }
   }
   function end(){
     pinch=null
   }
   const passive={passive:true}
   document.addEventListener('touchstart',start,passive)
   document.addEventListener('touchmove',zoom,passive)
   document.addEventListener('touchend',end,passive)
   viewport?.addEventListener('resize',zoom)
   return ()=>{
     document.removeEventListener('touchstart',start)
     document.removeEventListener('touchmove',zoom)
     document.removeEventListener('touchend',end)
     viewport?.removeEventListener('resize',zoom)
   }
 },[stage])
}
