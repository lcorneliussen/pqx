import {useLayoutEffect, useRef} from 'react'

// Follow the bottom edge of each phase, clear of the text in the history.
// When the caption sits above the order, travel around it in the side margins.
function route(figure,leg){
  const box=figure.getBoundingClientRect()
  const card=figure.querySelector('#order').getBoundingClientRect()
  const [command,event,result]=[...figure.querySelectorAll('.phase-button')].slice(3).map(button=>{
    const rect=button.getBoundingClientRect()
    return {x:rect.left-box.left+rect.width/2,y:rect.bottom-box.top-1,w:rect.width}
  })
  const {x,y,w}=command
  const top=card.top-box.top+1
  const right=card.right-box.left
  const narrow=card.left-box.left<1
  const hop=(a,b)=>`Q ${(a.x+b.x)/2} ${a.y-7} ${b.x} ${b.y}`
  const out=narrow
    ? `M 54 ${top} Q -6 ${top-6} -6 ${top-74} L -6 ${y+44} Q -6 ${y} 42 ${y} L ${x} ${y}`
    : `M ${x-.84*w} ${top} C ${x-.55*w} ${y+36} ${x-.53*w} ${y} ${x-.31*w} ${y} L ${x} ${y}`
  if(leg==='command')return {path:out}
  if(leg==='rejected')return {path:out,reverse:true}
  if(leg==='event')return {path:`M ${x} ${y} ${hop(command,event)}`}
  const drop=narrow
    ? `Q ${right+6} ${y} ${right+6} ${y+42} L ${right+6} ${top-68} Q ${right+6} ${top-7} ${right-48} ${top}`
    : `C ${right+5} ${y} ${right+24} ${top-44} ${right-54} ${top}`
  const across=`M ${event.x} ${event.y} ${hop(event,result)}`
  const arc=document.createElementNS('http://www.w3.org/2000/svg','path')
  arc.setAttribute('d',across)
  return {path:across+' '+drop,arrival:arc.getTotalLength()+'px'}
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

export function ServerFlight({order,paused}){
  const ball=useRef(null)
  const flight=useRef(null)
  const leg=order.failed?'rejected':['command','event','representation'][order.step-3]
  useLayoutEffect(()=>{
    const node=ball.current
    if(!node||matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const figure=node.closest('figure')
    function place(){
      const path=route(figure,leg)
      node.style.offsetPath='path("'+path.path+'")'
      const points=keyframes(path)
      if(flight.current)flight.current.effect.setKeyframes(points)
      else flight.current=node.animate(points,{duration:duration[leg],fill:'both'})
    }
    place()
    // A direct link or a click on the diagram starts at that phase.
    if(paused)flight.current.currentTime=duration[leg]*(leg==='representation' ? .36 : 1)
    const resize=new ResizeObserver(place)
    resize.observe(figure)
    resize.observe(figure.querySelector('#flow'))
    return ()=>{
      resize.disconnect()
      flight.current.cancel()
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
  return <span id="server-ball" ref={ball} data-leg={leg} aria-hidden="true"/>
}
