import {needsApproval,valid} from './order.mjs'

// A comparison owns one draft. Both pictures see each press at the same time.
// In the broken saving example only the count and total wait for the reply.
export function prepareIllustratedOrder(block,take){
 if(!block.querySelector('[data-step]'))return
 const german=document.documentElement.lang==='de'
 const t=(en,de)=>german?de:en
 const money=n=>t('€'+n*50,n*50+' €')
 const id=block.dataset.example
 const timed=id==='commit'||id==='saving'
 const steps=block.querySelectorAll('[data-step]')
 const sends=block.querySelectorAll('.ex-send')
 const status=block.querySelectorAll('.ex-status,.after-scene .ex-top b:not(.ex-total)')
 const check=block.querySelector('.ex-check')
 const delta=block.querySelector('.ex-delta')
 const field=block.querySelector('[data-target=row]')
 const formStatus=block.querySelector('[data-target=total]')?.firstChild
 const pictures=[...block.querySelectorAll('.proof-scene')].filter(n=>n.querySelector('.ex-quantity'))
 let saved,count,reply

 function paint(phase){
   const pending=phase==='pending'
   if(phase)block.dataset.saving=phase
   if(check)check.setAttribute('aria-label',pending?t('Saving','Speichern…'):t('Saved','Gespeichert'))
   if(delta){
     const change=count-saved
     delta.textContent=change?(change>0?'+':'−')+Math.abs(change):''
   }
   for(const scene of pictures){
     const shown=pending&&delta&&scene.classList.contains('before-scene')?saved:count
     scene.querySelector('.ex-quantity b').textContent=shown
     scene.querySelector('.ex-total').textContent=money(shown)
   }
   for(const step of steps)step.setAttribute('aria-disabled',!valid(count+Number(step.dataset.step)))
   if(field)field.textContent=count
   if(!sends.length)return
   const approval=needsApproval(count)
   const sent=block.hasAttribute('data-sent')
   const result=approval?t('Awaiting approval','Wartet auf Freigabe'):t('In print queue','Druck vorgemerkt')
   const label=sent?result:t('Draft','Entwurf')
   for(const node of status)node.textContent=label
   if(formStatus)formStatus.nodeValue=label
   for(const send of sends){
     const primary=approval?t('Request approval','Freigabe anfragen'):send.dataset.send
     const reverse=approval?t('Withdraw request','Zurückziehen'):send.dataset.cancel
     send.textContent=sent?reverse:primary
     send.setAttribute('aria-disabled',pending)
   }
 }

 function start(){
   if(!timed)return
   clearTimeout(reply)
   saved=count=id==='commit'?8:9
   paint('ready')
 }
 function change(amount){
   if(!valid(count+amount))return
   count+=amount
   if(!timed){paint();return}
   // A second press replaces the queued save. A check belongs to the last reply.
   clearTimeout(reply)
   if(count===saved){paint('ready');return}
   paint('pending')
   reply=setTimeout(()=>{
     saved=count
     paint('saved')
   },1450)
 }
 function reset(){
   if(!block.hasAttribute('data-sent'))return
   block.removeAttribute('data-sent')
   paint()
 }

 saved=count=Number(pictures[0].querySelector('.ex-quantity b').textContent)
 for(const button of steps){
   button.onfocus=()=>take('number')
   button.onclick=()=>{
     take('number')
     // The static fallback shows the pending change on one side and the result on the other.
     if(timed&&!block.dataset.saving)saved=count=Number(button.parentNode.querySelector('b').textContent)
     change(Number(button.dataset.step))
   }
 }
 for(const send of sends){
   send.onfocus=()=>take('total')
   send.onclick=()=>{
     if(send.getAttribute('aria-disabled')==='true')return
     take('total')
     block.toggleAttribute('data-sent')
     paint()
   }
 }
 return {start,reset,change}
}
