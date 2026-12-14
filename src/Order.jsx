import {Fragment, useEffect, useState, useRef, useLayoutEffect} from 'react'
import {useOrderZoom} from './useOrderZoom.js'
import {ServerFlight} from './ServerFlight.jsx'
import {createRoot} from 'react-dom/client'
import {createPortal, flushSync} from 'react-dom'
import {NumberInput, NumberInputGroup, NumberInputControl, NumberInputIncrement, NumberInputDecrement} from '@ui-sdk/react/number-input'

import {
  draft, read, current, statusOf, canRestore, primary, valid, needsApproval,
  preview, edit, commit, record, represent, timeline, seek, scene, history, discover,
  displayedCount, rejectChange
} from './order.mjs'

const de = document.documentElement.lang === 'de'
const t = (en, german) => de ? german : en
const currency = new Intl.NumberFormat(de?'de-DE':'en-IE',{style:'currency',currency:'EUR',maximumFractionDigits:0})
const touchScreen = matchMedia('(pointer:coarse)')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const stages = [...document.querySelectorAll('.guide-cycle article h3')].map(h=>h.textContent)
const phrases = [...document.querySelectorAll('.guide-cycle > p a')].map((a,i)=>({
  id:'phrase-'+(i+1),stage:Number(a.dataset.step)-1,words:a.textContent
}))
const descriptions = stages.map((_,i)=>phrases.filter(p=>p.stage===i).map(p=>p.id).join(' '))
const sentences=[]
for(const phrase of phrases){
  if(!sentences.length||/[.!?]$/.test(sentences.at(-1).at(-1).words))sentences.push([])
  sentences.at(-1).push(phrase)
}
const lead = document.querySelector('#lead p')
const params = new URLSearchParams(location.search)
const saved = Number(params.get('qty'))
const example = timeline()
const initialPosition = motion.matches || location.hash || params.has('at') || valid(saved) ? null : 0

// Pass the demo to the translated page in this tab only. Consume it once,
// so opening a fresh page or reloading never replays an earlier order.
const transferKey='pqx.change-language'
function takeOrder(){
 try{
   const raw=sessionStorage.getItem(transferKey)
   if(!raw)return
   sessionStorage.removeItem(transferKey)
   const {url,expires,state}=JSON.parse(raw)
   if(url===location.href&&Date.now()<expires&&valid(state?.manual?.count))return state
 }catch{}
}

function Prints(){
 return (
<svg id="prints" viewBox="0 0 80 96" aria-hidden="true">
<defs><g id="sheet"><rect width="63" height="80" fill="#fffdf3" stroke="#958e76"/><svg x="5" y="5" width="53" height="66" viewBox="0 0 53 66">
<rect width="53" height="66" fill="#fed392"/><circle cx="32" cy="21" r="13" fill="#e5542e"/>
<path d="M0 37Q19 22 53 32V66H0Z" fill="#eb8850"/><path d="M0 42Q28 44 53 32V66H0Z" fill="#659891"/>
<path d="M0 42Q40 50 53 63V66H0Z" fill="#163f40"/><path d="M28 42h14m-19 4h16m-7 4h13" stroke="#ffedc5"/></svg></g></defs>
<use href="#sheet" transform="translate(15 5) rotate(7)"/><use href="#sheet" transform="translate(3 12) rotate(-5)"/>
</svg> )
}

const money=n=>currency.format(n*50)
const prints=n=>de?n+(n===1?' Druck':' Drucke'):n+(n===1?' print':' prints')
const labels={
  quantity:t('Change quantity','Menge ändern'),
  undo:t('Undo change','Rückgängig'),
  approve:t('Approve as Mira','Als Mira freigeben'),
  SendToPrint:t('Send to print','Drucken'),
  RequestApproval:t('Request approval','Freigabe anfragen'),
  Withdraw:t('Withdraw request','Zurückziehen'),
  CancelPrint:t('Cancel print job','Druck abbrechen')
}
const shortLabels={
  quantity:t('Quantity','Menge'),
  undo:t('Undo','Rückgängig'),
  approve:t('Approve','Freigeben'),
  SendToPrint:t('Print','Drucken'),
  RequestApproval:t('Approval','Freigabe'),
  Withdraw:t('Withdraw','Zurückziehen'),
  CancelPrint:t('Cancel print','Abbrechen')
}

function Journal({order}){
 const {command,count,events,proposed}=order
 const last=events.at(-1)
 const request=command==='ChangeQuantity'?proposed:count
 return <div id="journal">
   <div className="row"><small>{t('Simulated server','Simulierter Server')}</small>
   <small>{events.length} {events.length===1?t('event','Ereignis'):t('events','Ereignisse')}</small></div>
   <div className="entry" key={events.length+':'+command}>
     {order.failed?t('ChangeQuantity failed','ChangeQuantity fehlgeschlagen')+' · '+order.failed:
      command?<><span aria-hidden="true">↑</span> {command} · {request}</>:
      last?<><b>#{events.length} {last.type}</b> · {last.from!==last.quantity?last.from+' → ':''}{last.quantity} · {last.command==='Approve'?'Mira':t('You','Du')}</>:
      t('No command yet.','Noch kein Auftrag.')}
   </div>
 </div>
}

const statuses={
 draft:t('Draft','Entwurf'),waiting:t('Awaiting approval','Wartet auf Freigabe'),
 approved:t('Approved','Freigegeben'),queued:t('In print queue','Druck vorgemerkt')
}
function describe({source,action,command,event,result}){
 const view=v=>v&&(v.status==='draft'?prints(v.count)+' · '+money(v.count):statuses[v.status])
 const compact=v=>v&&({
   draft:v.count+' · '+money(v.count),waiting:t('Pending','Angefragt'),
   approved:statuses.approved,queued:t('In queue','Vorgemerkt')
 }[v.status])
 let change,short
 if(action){
   const {intent,from,to,undo,affordance}=action
   if(intent==='ChangeQuantity'){
     change=valid(to)?(undo?t('Restore ','Zurück auf ')+to:from+' → '+prints(to)):labels.quantity
     short=valid(to)?undo?t('Undo to ','Zurück auf ')+to:prints(to):shortLabels.quantity
   }else{
     change={
       RequestApproval:t('Ask Mira','Mira fragen'),SendToPrint:t('Print ','Drucke ')+from,
       Approve:t('Mira approves','Mira stimmt zu'),Withdraw:labels.Withdraw,
       CancelPrint:t('Cancel job 018','Auftrag 018 stoppen')
     }[intent]
     short=intent==='SendToPrint'?change:shortLabels[affordance]
   }
 }
 return {
   full:[view(source),labels[action?.affordance],change,command,event,view(result)],
   compact:[compact(source),null,short,command,event,compact(result)]
 }
}

function Line({kind,line}){
 const {full,compact}=describe(line)
 return <div className="history-line" data-line={kind} aria-hidden={kind==='leaving'}>
   {full.map((value,i)=><div key={i} className="fact" data-shown={!!value}>
     {compact[i]===value?value:<><span>{value}</span><span>{compact[i]}</span></>}
   </div>)}
 </div>
}

function Choice({action,control,lit,link,choose}){
 const [previous,setPrevious]=useState(action)
 useEffect(()=>{if(action)setPrevious(action)},[action])
 const label=action||previous
 const text=<><span>{labels[label]}</span><span>{shortLabels[label]}</span></>
 if(!action)return <span className="retired" aria-hidden="true">{text}</span>
 return <button id={'branch-'+control} type="button" aria-controls={control}
   aria-label={t('Show ','Zeigen · ')+labels[action]} data-lit={lit===control||lit==='all'}
   {...link(control)} onClick={()=>choose(control)}>{text}</button>
}

function Cycle({order,step,choices,lit,link,onSeek,choose,send,found}){
 // Reading the explanation never seeks the demo or sends a command.
 const [pointed,point]=useState(null)
 const [focused,focus]=useState(null)
 const paired=pointed?.stage??focused
 function explain(stage,phrase){
   return {
     onPointerEnter:e=>{if(e.pointerType!=='touch')point({stage,phrase})},
     onPointerLeave:e=>{if(e.pointerType!=='touch')point(null)},
     onPointerUp:e=>{if(e.pointerType==='touch')point({stage,phrase})}
   }
 }
 useEffect(()=>{
   const clear=e=>{if(!e.target.closest('#lead [data-paired],#cycle li'))point(null)}
   document.addEventListener('pointerdown',clear)
   return ()=>document.removeEventListener('pointerdown',clear)
 },[])
 const {leaving,last,active}=history(order)
 const complete=order.step===5
 const showActive=!complete||!!lit||found.some(Boolean)
 const picking=showActive&&!active.action
 const names=describe(complete?last:active).full
 const index=order.events.length-(order.step===4?1:0)
 function navigate(event, i){
   const last=stages.length-1
   const target={
     ArrowRight:i===last?0:i+1, ArrowLeft:i===0?last:i-1,
     Home:0, End:last
   }[event.key]
   if(target===undefined)return
   event.preventDefault()
   event.currentTarget.closest('ol').querySelectorAll('.phase-button')[target].focus({preventScroll:true})
   onSeek(target)
 }
 return <div id="flow" data-last={!!last} data-rolling={!!leaving} data-complete={complete}>
   {createPortal(sentences.map((sentence,n)=><Fragment key={sentence[0].id}>
     {n>0?' ':null}<span className="sentence">{sentence.map(({id,stage,words},i)=><Fragment key={id}>
       {i>0?' ':null}<span id={id} data-paired={pointed?.phrase?pointed.phrase===id:paired===stage} {...explain(stage,id)}>{words}</span>
     </Fragment>)}</span>
   </Fragment>),lead)}
   <div className="back" aria-hidden="true" data-label={stages[paired]}/>
   <ol id="cycle" aria-label={t('Affordance cycle','Affordance Cycle')}>
     {stages.map((name,i)=><li key={i} className={i===1?'fork':''} {...explain(i)}
       onFocus={e=>{if(e.target.matches(':focus-visible')){point(null);focus(i)}}} onBlur={()=>focus(null)}>
       <button className="phase-button" type="button" {...(i===1?link('all'):{})} aria-current={i===step?'step':undefined} aria-controls="stage caption"
         data-paired={paired===i} aria-describedby={descriptions[i]}
         aria-label={t('Show step ','Schritt ')+(i+1)+' · '+name+(names[i]?' · '+names[i]:'')}
         onKeyDown={e=>navigate(e,i)} onClick={()=>onSeek(i)}>
         <span>{i+1}</span>{' '}<b>{name}</b>
       </button>
       {i===1&&picking&&<div className="choices" data-active={step===1}>
         {found.map((action,slot)=>{
           const control=action===send?'send':action
           return <Choice key={slot} action={choices.includes(control)?action:null}
             control={control} lit={lit} link={link} choose={choose}/>
         })}
       </div>}
     </li>)}
   </ol>
   <div id="history">
     {leaving&&<Line kind="leaving" key={index-2} line={leaving}/>}
     {last&&<Line kind="last" key={index-1} line={last}/>}
     {showActive&&<Line kind="active" key={index} line={active}/>}
   </div>
 </div>
}

function SaveMark({saved}){
 return <span id={saved?'saved':'saving'} className="save-mark" role="status"
    aria-label={saved?t('Quantity saved','Menge gespeichert'):t('Saving quantity','Menge wird gespeichert')}>
   <svg viewBox="0 0 24 20" aria-hidden="true">
     <circle cx="4" cy="10" r="1.7"/><circle cx="11" cy="10" r="1.7"/><circle cx="18" cy="10" r="1.7"/>
     <path d="M4 10l5.5 5.5L20 4.5" pathLength="1" fill="none" stroke="currentColor"
       strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
   </svg>
 </span>
}

function Quantity({order,lit,update,confirm,cancel}){
 const {count,proposed,step}=order
 const [typing,setTyping]=useState(false)
 const [stepping,setStepping]=useState(false)
 const pending=step===3||step===4
 useLayoutEffect(()=>{if(proposed===undefined)setTyping(false)},[proposed])
 const editing=(order.typing===true||typing)&&!pending
 const target=proposed===undefined?count:proposed
 const value=editing?target:displayedCount(order)
 const saving=!editing&&value!==count
 const saved=!editing&&step===5&&current(order)?.type==='QuantityChanged'

 function change(n,details){
   if(pending||details.reason==='input-commit')return details.cancel()
   if(details.reason==='input-change'){
     setStepping(false)
     setTyping(true)
     return update(n,true)
   }
   // The draft owns the value while the SDK handles stepping and keyboard input.
   details.cancel()
   setTyping(false)
   update(Math.max(1,Math.min(99,n)))
 }
 function type(e){
   const raw=e.currentTarget.value
   if(!pending&&/^\d+$/.test(raw)&&!valid(Number(raw))){
     setTyping(true)
     update(Number(raw),true)
   }
 }
 function keys(e){
   if(e.key==='Escape'&&!pending){setTyping(false);cancel()}
   if(e.key==='Enter'){
     if(proposed===undefined)setTyping(false)
     confirm()
   }
 }
 return <NumberInput id="quantity" data-editing={editing} className={'quantity'+(lit?' reveal':'')+(stepping?' stepping':'')}
   min={0} max={100} value={value} readOnly={pending} onValueChange={change}>
   <NumberInputGroup className="quantity-group"
      onPointerDownCapture={e=>setStepping(e.target.tagName==='BUTTON')}
      onKeyDownCapture={keys} onBlurCapture={()=>{
        setStepping(false)
        if(proposed===undefined)setTyping(false)
        else if(editing)confirm()
      }}>
     <NumberInputIncrement id="plus" disabled={target>=99} aria-label={t('One more print','Ein Druck mehr')}>+</NumberInputIncrement>
     <NumberInputControl id="qty" onInput={type} onPointerDown={e=>{
         if(pending)return
         // The first tap discovers the controls without opening the keyboard.
         if(e.pointerType==='touch'){
           if(!lit)e.preventDefault()
         }else setTyping(true)
       }} onClick={e=>{
         if(!pending&&document.activeElement===e.currentTarget)setTyping(true)
       }} aria-invalid={!valid(target)} aria-busy={saving}
       aria-label={t('Quantity','Menge')} aria-describedby="undo-hint rule"/>
     <NumberInputDecrement id="minus" disabled={target!==null&&target<=1} aria-label={t('One fewer print','Ein Druck weniger')}>−</NumberInputDecrement>
     {(saving||saved)&&<SaveMark saved={saved}/>}
   </NumberInputGroup>
 </NumberInput>
}

function Order(){
 const [restored]=useState(takeOrder)
 const [manual,setManual]=useState(()=>restored?.manual??draft(valid(saved)?saved:8))
 const [frames,setFrames]=useState(restored?.frames??example)
 const [index,setIndex]=useState(restored?restored.index:initialPosition)
 const [running,setRunning]=useState(restored?restored.running&&!motion.matches:initialPosition!==null)
 const [exploring,setExploring]=useState(null)
 const [found,setFound]=useState(restored?.found??[])
 const [failNext,setFailNext]=useState(restored?.failNext??false)
 const [notice,setNotice]=useState(restored?.notice??false)
 const [returnTo,setReturnTo]=useState(()=>document.querySelectorAll('article')[restored?.article]??null)
 const stage=useRef(null)
 const cursor=useRef(null)
 const frame=frames[index]
 const order=frame?.order??manual
 const {step,count,events,proposed,choice}=order
 const shown=displayedCount(order)
 const status=statusOf(order)
 const last=current(order)
 const isDraft=status==='draft'
 const pending=step===3||step===4
 const changing=proposed!==undefined
 const invalid=changing&&!valid(proposed)
 const send=primary({...order,count:shown})
 const choices=isDraft?(canRestore(order)&&!invalid?['quantity','undo','send']:['quantity','send']):
   status==='waiting'?['approve','send']:['send']
 const hover=exploring==='all'||choices.includes(exploring)?exploring:null
 const lit=hover??(step===1||step===2?choice:null)
 const active=hover&&step===0?1:step
 const pauseForHover=!!hover&&!pending&&step!==5
 const touch=touchScreen.matches
 const aim=running&&!pauseForHover&&!motion.matches?frame.aim:''
 // A tap on the total reveals what sending would do. Only tapping the
 // button itself sends the order. The quantity controls appear on the row tap.
 const targetId=touch&&step===1?({prints:'prints',send:'total'}[aim]??''):aim

 useLayoutEffect(()=>{
   const language=document.getElementById('language')
   function transfer(e){
     if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
     const state={manual,frames,index,running,found,failNext,notice}
     if(state.index===null||state.frames===example)delete state.frames
     if(returnTo)state.article=[...document.querySelectorAll('article')].indexOf(returnTo)
     try{
       sessionStorage.setItem(transferKey,JSON.stringify({url:language.href,expires:Date.now()+30000,state}))
     }catch{}
   }
   language.addEventListener('click',transfer)
   return ()=>language.removeEventListener('click',transfer)
 },[manual,frames,index,running,found,failNext,notice,returnTo])

 // Remember the actual action. Finding “Send to print” does not reveal
 // “Request approval” when a larger order replaces that choice.
 const available=choices.map(key=>key==='send'?send:key)
 const offered=available.join(',')
 useLayoutEffect(()=>{
   const seen=hover==='all'?available:[hover,step>=1&&(step<=4||choice==='quantity')?choice:null]
     .filter(Boolean).map(key=>key==='send'?send:key)
   setFound(previous=>discover(previous,available,seen))
 },[hover,choice,step,offered,frames])

 // A branch and its control share one highlight. Looking never submits anything.
 function inspect(key){
   if(pending||key==='quantity'&&!isDraft||key==='send'&&changing)return
   if(frame&&step<=1)takeOver(read(order))
   setExploring(key)
 }
 useOrderZoom(stage,inspect)
 function exploreRow(e){
   if(e.target.closest('button'))return
   inspect(e.currentTarget.id==='product'?'quantity':'send')
 }
 useEffect(()=>{
   if(!exploring)return
   function outside(e){
     if(e.pointerType==='touch'&&!e.target.closest('#product,#sum'))setExploring(null)
   }
   document.addEventListener('pointerdown',outside)
   return ()=>document.removeEventListener('pointerdown',outside)
 },[exploring])
 function link(key){
   const leave=()=>setExploring(old=>old===key?null:old)
   return {
     onPointerEnter:e=>{if(e.pointerType==='mouse')setExploring(key)},
     onPointerLeave:e=>{if(e.pointerType==='mouse')leave()},
     onFocus:e=>{if(e.target.matches(':focus-visible'))setExploring(key)},
     onBlur:e=>{if(!e.currentTarget.matches(':hover'))leave()}
   }
 }
 function takeOver(next){
   setRunning(false)
   setIndex(null)
   setManual(next)
   setNotice(false)
 }
 function update(n,typing){
   if(!pending)takeOver(edit(order,n,typing))
 }
 function confirm(){
   if(step===2&&choice==='quantity'&&!invalid)takeOver(commit(order))
 }
 function cancel(){
   if(changing&&!pending)takeOver(read(order))
 }
 function act(key){
   if(pending||invalid||changing&&key!=='undo')return
   if(document.activeElement.matches(':focus-visible')){
     if(key==='approve')stage.current.querySelector('#send').focus({preventScroll:true})
     if(key==='undo')stage.current.querySelector('#qty').focus({preventScroll:true})
   }
   takeOver(commit(preview(order,key)))
 }
 function choose(key){
   const source=step===4?{...order,events:events.slice(0,-1)}:order
   const sequence=timeline(read(source),key,proposed)
   setFrames(sequence)
   setIndex(1)
   setRunning(false)
   setNotice(false)
 }
 function jump(to){
   if(to===0&&step!==5)setFound([])
   if(to===1)setFound(previous=>discover(previous,available,available))
   setRunning(false)
   setNotice(false)
   if(frame){
     setIndex(seek(frames,index,to))
     return
   }
   const result=step===4||step===5
   const start=result?{count:events.at(-1).from,events:events.slice(0,-1),step:0}:read(order)
   const branch=choice??(isDraft?'quantity':'send')
   const sequence=timeline(start,branch,result?events.at(-1).quantity:proposed)
   setFrames(sequence)
   setIndex(seek(sequence,result?sequence.findIndex(f=>f.order.step===step):0,to))
 }
 function play(){
   if(running)return setRunning(false)
   setExploring(null)
   if(!frame||index===frames.length-1){
     setFound([])
     setFrames(example)
     setIndex(0)
   }
   setNotice(false)
   setRunning(true)
 }

 useEffect(()=>{
   function showExample(){
     const parts=location.hash.match(/^#try-(\w+)-([1-6])$/)
     if(!parts)return setReturnTo(null)
     const sequence=scene(parts[1])
     if(!sequence)return
     const phase=Number(parts[2])-1
     setFailNext(parts[1]==='failure')
     setFound([])
     setFrames(sequence)
     setIndex(seek(sequence,0,phase))
     setRunning(false)
     setNotice(false)
     document.getElementById('example').scrollIntoView({block:'start'})
     if(document.activeElement.matches('a.try:focus-visible')){
       document.querySelectorAll('.phase-button')[phase].focus({preventScroll:true})
     }
     setExploring(null)
   }
   function follow(e){
     const link=e.target.closest('a.try')
     if(!link||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
     setReturnTo(link.closest('article'))
     if(link.hash===location.hash){
       e.preventDefault()
       showExample()
     }
   }
   document.addEventListener('click',follow)
   window.addEventListener('hashchange',showExample)
   if(!restored)showExample()
   else if(location.hash.startsWith('#try-'))document.getElementById('example')?.scrollIntoView({block:'start'})
   return ()=>{
     document.removeEventListener('click',follow)
     window.removeEventListener('hashchange',showExample)
   }
 },[])

 const rejecting=failNext&&order.command==='ChangeQuantity'
 function reject(){
   setFailNext(false)
   takeOver(rejectChange(order))
 }
 useEffect(()=>{
   if(!running||pauseForHover)return
   const timer=setTimeout(()=>{
     if(rejecting)return reject()
     if(index===frames.length-2){
       const end=frames.at(-1).order
       takeOver(end)
       setNotice(end.events.at(-1)?.undo||statusOf(end)==='draft')
     }else setIndex(index+1)
   },frame.ms)
   const stop=()=>setRunning(false)
   document.addEventListener('visibilitychange',stop)
   motion.addEventListener('change',stop)
   return ()=>{
     clearTimeout(timer)
     document.removeEventListener('visibilitychange',stop)
     motion.removeEventListener('change',stop)
   }
 },[running,index,frames,pauseForHover,rejecting])

 // Each new edit replaces the timer. Only the final quantity crosses the boundary.
 useEffect(()=>{
   if(frame)return
   const transition={
     2:choice==='quantity'&&!invalid&&!manual.typing?[750,commit]:null,
     3:[700,record],4:[500,represent],5:[2100,read]
   }[step]
   if(!transition)return
   const timer=setTimeout(()=>{
     if(rejecting)return reject()
     setManual(transition[1])
     if(step===4&&choice==='undo')setNotice(true)
   },transition[0])
   return ()=>clearTimeout(timer)
 },[frame,manual,rejecting])
 useEffect(()=>{
   if(!notice)return
   const timer=setTimeout(()=>setNotice(false),3900)
   return ()=>clearTimeout(timer)
 },[notice])

 useLayoutEffect(()=>{
   if(!targetId)return
   const target=stage.current.querySelector('#order #'+targetId)
   if(!target)return
   const point=cursor.current
   const position=()=>{
     const rect=target.getBoundingClientRect()
     const box=stage.current.getBoundingClientRect()
     // Keep the pointer clear of the quantity just below the plus sign.
     const x=rect.x+rect.width*(touch ? .5 : aim==='plus' ? .69 : .55)
     const y=rect.y+rect.height*(touch ? .5 : aim==='plus' ? .42 : .6)
     point.style.transform='translate('+(x-box.x)+'px,'+(y-box.y)+'px)'
   }
   position()
   const observer=new ResizeObserver(position)
   observer.observe(stage.current)
   observer.observe(target)
   let press
   if(!touch&&step===2)press=point.firstChild.animate(
     [{transform:'scale(1)'},{transform:'scale(.7)'},{transform:'scale(1)'}],
     {duration:320,delay:aim==='plus'?0:frame.ms-340})
   return ()=>{observer.disconnect();press?.cancel()}
 },[aim,targetId,touch,proposed,step])

 const results={
   waiting:t('Mira has your request. You can withdraw it or approve it as Mira.','Mira hat deine Anfrage. Du kannst sie zurückziehen oder als Mira freigeben.'),
   approved:t('Mira approved the order. You can now send it to print.','Mira hat die Bestellung freigegeben. Jetzt kannst du drucken.'),
   queued:t('Your job is in the queue. You can still cancel it.','Dein Auftrag steht in der Warteschlange. Du kannst ihn noch abbrechen.'),
   draft:needsApproval(count)?
     t(prints(count)+' cost '+money(count)+'. Now you need Mira’s approval to print.',prints(count)+' kosten '+money(count)+'. Jetzt brauchst du Miras Freigabe.'):
     t(prints(count)+' for '+money(count)+'. You can print now.',prints(count)+' für '+money(count)+'. Du kannst direkt drucken.')
 }
 const options={
   all:isDraft?(needsApproval(count)?
     t('Change the quantity or ask Mira for approval.','Ändere die Menge oder bitte Mira um Freigabe.'):
     t('Change the quantity or send the order to print.','Ändere die Menge oder starte den Druck.')):results[status],
   quantity:needsApproval(shown)?
     t('The quantity saves automatically. Only “Request approval” contacts Mira.','Die App speichert die Menge automatisch. Erst „Freigabe anfragen“ schickt Mira die Anfrage.'):
     t('The app saves the quantity automatically. Only “Send to print” queues the job.','Die App speichert die Menge automatisch. Den Druck startest du mit „Drucken“.'),
   undo:t('Undo changes the quantity back to '+last?.from+'.','„Rückgängig“ setzt die Menge wieder auf '+last?.from+'.'),
   approve:t('Mira can approve the order from her screen.','Mira kann die Bestellung an ihrem Bildschirm freigeben.'),
   SendToPrint:t('Send '+prints(count)+' to the print queue.','Schick '+prints(count)+' in die Warteschlange.'),
   RequestApproval:t('Ask Mira to approve '+money(count)+' before printing.','Bitte Mira um Freigabe für '+money(count)+'.'),
   Withdraw:t('Withdraw your request. The draft keeps all '+prints(count)+'.','Zieh die Anfrage zurück. Im Entwurf bleiben '+prints(count)+'.'),
   CancelPrint:t('You can cancel before printing starts.','Du kannst abbrechen, solange der Druck noch nicht läuft.')
 }
 const action=lit==='send'?send:lit
 const captions=[
   last?results[status]:count===8?t('Eight prints cost €400. We need three more.','Acht Drucke kosten 400 €. Wir brauchen noch drei.'):results[status],
   options[action]??results[status],
   invalid?t('How many prints do you want?','Wie viele Drucke möchtest du?'):
     choice==='undo'?t('Undo restores '+prints(proposed)+' for '+money(proposed)+'.','Danach stehen wieder '+prints(proposed)+' für '+money(proposed)+' im Entwurf.'):
     changing?t('Above €500, you’ll need approval before you can print.','Über 500 € brauchst du vor dem Druck eine Freigabe.'):
       options[choice==='send'?send:choice],
   changing?t('The app asks the server to change the quantity from '+count+' to '+proposed+'.','Die App schickt dem Server die Änderung von '+count+' auf '+proposed+'.'):
     t('The server checks whether it can do this now.','Der Server prüft, ob der Auftrag jetzt möglich ist.'),
   changing?t('The server records the change from '+count+' to '+proposed+'.','Der Server hält die Änderung von '+count+' auf '+proposed+' fest.'):
     t('The server records its decision.','Der Server hält seine Entscheidung fest.'),
   results[status]
 ]
 const caption=failNext&&step===1?t('Try +. The next save will fail.','Drück auf +. Der nächste Speicherversuch schlägt fehl.'):
   !frame&&step===2&&choice==='quantity'&&changing&&!invalid?options.quantity:captions[active]
 const playLabel=running?'Pause':frame&&index<frames.length-1?t('Continue','Weiter'):step===0&&!events.length?t('Play demo','Demo starten'):t('Replay demo','Demo wiederholen')
 const rule=order.failed?t('Couldn’t save '+prints(order.failed)+'. Restored '+count+'.',prints(order.failed)+' konnte ich nicht speichern. Es bleibt bei '+count+'.'):
   invalid?t('Enter a whole number from 1 to 99.','Gib eine ganze Zahl von 1 bis 99 ein.'):
   isDraft?needsApproval(shown)?t('Over €500. Mira must approve.','Über 500 €. Mira muss zustimmen.'):t('Up to €500, you can print directly.','Bis 500 € kannst du direkt drucken.'):
   status==='waiting'?t('Mira has your request.','Mira hat deine Anfrage.'):
   status==='approved'?t('Mira approved this order.','Mira hat die Bestellung freigegeben.'):
   t('Printing hasn’t started.','Der Druck hat noch nicht begonnen.')
 const block=pending||changing
 const revealQuantity=isDraft&&(lit==='quantity'||lit==='all')
 const hint=isDraft&&(lit==='quantity'||changing)?
   t('Quantity saves automatically.','Die App speichert die Menge automatisch.'):''
 return <figure data-step={step+1}>
   <Cycle order={order} found={found} step={active} choices={choices} lit={lit} link={link} onSeek={jump} choose={choose} send={send}/>
   <ServerFlight order={order} paused={!!frame&&!running}/>
   <div id="stage" ref={stage}>
     <div id="order" data-lit={lit}>
       <div className="row"><small>{t('Print order','Druckauftrag')} · 018</small><span className="tag status" key={status} role="status">{statuses[status]}</span></div>
       <div id="product" onClick={exploreRow} {...link('quantity')}>
         <Prints/>
         <div className="item">
           <strong>{t('Art prints','Kunstdrucke')}</strong><span>{t('€50 each','50 € pro Stück')}</span>
           <span id="undo-hint" role="status">{revealQuantity&&!changing&&!pending&&t('You can undo this change.','Du kannst das rückgängig machen.')}</span>
         </div>
         {isDraft?<Quantity order={order} lit={revealQuantity} update={update} confirm={confirm} cancel={cancel}/>:<span className="fixed-count">{count}</span>}
       </div>
       <div id="sum" className="row" onClick={exploreRow} {...link('send')}>
         <span id="rule" key={status} className={invalid||order.failed?'warn':''} role={order.failed?'alert':undefined}>{rule}</span>
         <output id="total" htmlFor="qty">{money(shown)}</output>
       </div>
       <div className="row controls">
         {order.failed?<button id="retry" onClick={()=>takeOver(commit(edit(order,order.failed)))}>{t('Try again','Erneut versuchen')}</button>:
           status==='waiting'?<button className="mira" id="approve" {...link('approve')} aria-disabled={pending} onClick={()=>act('approve')}>{labels.approve}</button>:
           canRestore(order)&&!invalid?<button id="undo" {...link('undo')} aria-disabled={pending} onClick={()=>act('undo')}>{t('↶ Undo','↶ Rückgängig')}</button>:
           invalid?<button id="reset" onClick={cancel}>{t('Cancel edit','Abbrechen')}</button>:
           <span id="hint" role="status">{notice?<span className="notice">{t('Change undone','Rückgängig gemacht')}</span>:hint}</span>}
         <button id="send" {...link('send')} aria-disabled={block} onClick={()=>act('send')}>
           <span key={send}>{labels[send]}</span>
         </button>
       </div>
     </div>
     <Journal order={order}/>
     {returnTo&&<a className="return-link" href={'#'+returnTo.id}>↓ {returnTo.querySelector('h3').textContent}</a>}
     {targetId&&<svg ref={cursor} id="cursor" aria-hidden="true" data-gesture={touch?'tap':'mouse'}
       viewBox={touch?'0 0 52 52':'0 0 36 44'}>
       {touch?<g key={targetId+':'+proposed}>
          <circle cx="26" cy="26" r="13"/>
          <circle cx="26" cy="26" r="22"/>
        </g>:<path d="M2 2L5 34 13 25 21 41 29 37 21 22 34 21Z" fill="#192523" stroke="white" strokeWidth="3" strokeLinejoin="round"/>}
     </svg>}
   </div>
   <figcaption>
     <div><span className="tag" id="phase">{active+1} / 6 · {stages[active]}</span><span id="caption" role="status">{caption}</span></div>
     <button id="play" disabled={!frame&&block} title={playLabel} aria-label={playLabel} onClick={play}>
       <svg viewBox="0 0 24 24" aria-hidden="true"><path d={running?'M5 4H10V20H5ZM14 4H19V20H14Z':'M6 3L21 12L6 21Z'}/></svg>
       <span>{playLabel}</span>
     </button>
     <a className="catalog-link" href="#principles">{t('Explore the principles','Zu den Prinzipien')} ↓</a>
   </figcaption>
 </figure>
}

// Lay out the order before the browser follows a link to a principle below it.
const root=createRoot(document.querySelector('#example'))
document.querySelector('#hero').hidden=false
flushSync(()=>root.render(<Order/>))
