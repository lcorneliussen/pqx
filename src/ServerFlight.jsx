import {useLayoutEffect, useRef} from 'react'

// Keep the dotted path on the seams between columns, away from the words.
// With the caption above the order, run both connections along the margins.
function route(figure,leg){
  const box=figure.getBoundingClientRect()
  const card=figure.querySelector('#order').getBoundingClientRect()
  const [command,event,result]=[...figure.querySelectorAll('.phase-button')].slice(3).map(button=>{
    const rect=button.getBoundingClientRect()
    return {x:rect.left-box.left+rect.width/2,y:rect.bottom-box.top-1,w:rect.width}
  })
  const {x,y,w}=command
  const top=card.top-box.top+1
  const left=card.left-box.left
  const right=card.right-box.left
  const narrow=left<1
  const lane=narrow?-6:x-w/2
  const end=right+6
  const start=narrow?44:lane+32
  const out=`M ${start} ${top} C ${lane} ${top} ${lane} ${top-5} ${lane} ${top-30} L ${lane} ${y+13} Q ${lane} ${y} ${lane+13} ${y} H ${x}`
  const decision=`M ${x} ${y} H ${event.x}`
  const back=`M ${event.x} ${y} H ${result.x} L ${end-13} ${y} Q ${end} ${y} ${end} ${y+13} L ${end} ${top-30} C ${end} ${top-5} ${end} ${top} ${right-48} ${top}`
  const arrow=(dx,direction)=>`M ${dx-3} ${(y+top)/2-2*direction} l 3 ${4*direction} l 3 ${-4*direction}`
  const heads=arrow(lane,leg==='rejected'?1:-1)+(leg==='representation'?' '+arrow(end,1):'')
  const path=leg==='event'?decision:leg==='representation'?back:out
  const previous=leg==='event'?out:leg==='representation'?out+' '+decision:''
  return {path,previous,heads,reverse:leg==='rejected',arrival:leg==='representation'?result.x-event.x+'px':null,
    middle:(left+right)/2,top}
}

function keyframes({reverse,arrival}){
  const start={offsetDistance:reverse?'100%':'0%',offset:0}
  const end={offsetDistance:reverse?'0%':'100%',offset:1}
  if(!arrival&&!reverse)return [{...start,easing:'cubic-bezier(.2,.37,.45,1)'},end]
  const hold=arrival?[
    {offsetDistance:arrival,offset:.29},
    {offsetDistance:arrival,offset:.42,easing:'cubic-bezier(.52,0,.84,.52)'}
  ]:[]
  return [
    {...start,easing:reverse?'ease-in':'ease-out'},...hold,
    {...end,offset:.85,opacity:1,transform:'scale(1)'},
    {...end,opacity:0,transform:'scale(.25)'}
  ]
}

const duration={command:640,event:420,representation:1180,rejected:640}

function Endpoints({leg}){
  const reply=leg==='representation'||leg==='rejected'
  return <div id="endpoints">
    <span className="client">
      <svg viewBox="0 0 20 20"><rect x="2" y="3" width="16" height="13" rx="2"/><path d="M2 7h16"/></svg>App
    </span>
    <svg className="direction" viewBox="0 0 32 20"><path d={reply?'M30 10H2m5-5-5 5 5 5':'M2 10h28m-5-5 5 5-5 5'}/></svg>
    <span className="server">
      <svg viewBox="0 0 20 20"><rect x="2" y="3" width="16" height="6" rx="1.5"/><rect x="2" y="11" width="16" height="6" rx="1.5"/><path d="M5 6h1m-1 8h1"/></svg>Server
    </span>
  </div>
}

export function ServerFlight({order,paused}){
  const track=useRef(null)
  const flight=useRef(null)
  const leg=order.failed?'rejected':['command','event','representation'][order.step-3]
  useLayoutEffect(()=>{
    const diagram=track.current
    if(!diagram)return
    const node=diagram.querySelector('#server-ball')
    const figure=node.closest('figure')
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    function place(){
      const path=route(figure,leg)
      diagram.querySelector('.heads').setAttribute('d',path.heads)
      diagram.querySelector('.past').setAttribute('d',path.previous)
      diagram.querySelector('.current').setAttribute('d',path.path)
      diagram.style.setProperty('--middle',path.middle+'px')
      diagram.style.setProperty('--top',path.top-1+'px')
      if(motion.matches)return
      node.style.offsetPath='path("'+path.path+'")'
      const points=keyframes(path)
      if(flight.current)flight.current.effect.setKeyframes(points)
      else flight.current=node.animate(points,{duration:duration[leg],fill:'both'})
    }
    place()
    if(paused&&flight.current)flight.current.currentTime=duration[leg]*(leg==='representation' ? .36 : 1)
    const resize=new ResizeObserver(place)
    resize.observe(figure)
    resize.observe(figure.querySelector('#flow'))
    return ()=>{
      resize.disconnect()
      flight.current?.cancel()
      flight.current=null
    }
  },[order])
  useLayoutEffect(()=>{
    const animation=flight.current
    if(!animation||animation.playState==='finished')return
    if(paused)animation.pause()
    else if(animation.playState==='paused')animation.play()
  },[paused,order])
  if(!leg)return null
  return <div id="server-route" ref={track} data-leg={leg} aria-hidden="true">
    <svg className="connection" width="100%" height="100%">
      <path className="past"/><path className="current"/><path className="heads"/>
    </svg>
    <Endpoints leg={leg}/>
    <span id="server-ball" data-leg={leg}/>
  </div>
}
