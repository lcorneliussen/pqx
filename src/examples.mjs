import {draft,offer,edit,preview,commit,record,represent,read} from './order.mjs'

// A comparison borrows moments from the same order as the live demo.
// Only the presentation can be wrong. Both versions use the same decisions.
export function illustrate(key, before) {
  const eight=draft(), frames=[]
  function show(order, aim='', ms=1100) {
    frames.push({order,ms,aim})
  }
  function finish(action) {
    const request=commit(action), decision=record(request), result=represent(decision)
    show(request,'',850)
    show(decision,'',550)
    show(result,'',1900)
    show(read(result))
  }
  switch(key){
    case 'align':
      show(eight,'prints',900)
      show(offer(eight,'quantity'),'plus',1500)
      show(eight)
      break
    case 'reach':
      show(eight,'total',780)
      show(before?eight:offer(eight,'quantity'),'prints')
      break
    case 'quiet':
      show(offer(eight,'quantity'),'prints',1400)
      show(offer(eight,'send'),'send',1400)
      show(offer(eight,'quantity'),'plus')
      break
    case 'edit':
      show(offer(eight,'quantity'),'plus',800)
      show(edit(eight,9),'plus',1550)
      if(!before)finish(edit(eight,9))
      break
    case 'commit':
      show(offer(eight,'quantity'),'plus',1400)
      show(edit(eight,9),'plus',430)
      show(edit(eight,10),'plus',430)
      show(edit(eight,11),'plus',770)
      if(!before)finish(edit(eight,11))
      break
    case 'saving': {
      const nine=draft(9), change=edit(nine,10)
      show(offer(nine,'quantity'),'plus',680)
      show(change,'plus',1100)
      if(!before)finish(change)
      break
    }
    case 'scope': {
      const order=draft(11)
      const request=preview(order,'send')
      show(offer(order,'send'),'send',1200)
      show(request,'send',450)
      finish(request)
      break
    }
    case 'history': {
      const printed=represent(record(commit(preview(draft(10),'send'))))
      show(printed,'send',1450)
      if(!before){
        const cancel=preview(printed,'send')
        show(offer(printed,'send'),'send',1200)
        show(cancel,'send',820)
        finish(cancel)
      }
      break
    }
    case 'undo': {
      const changed=read(represent(record(commit(edit(eight,11)))))
      show(offer(changed,'undo'),'undo',1550)
      if(!before){
        const undo=preview(changed,'undo')
        show(undo,'undo',750)
        finish(undo)
      }
      break
    }
    default: throw Error('Unknown order example: '+key)
  }
  // With reduced motion, show the difference straight away.
  let still=0
  if(['reach','edit','saving'].includes(key))still=1
  if(key==='scope')still=frames.length-1
  if(key==='history'&&!before)still=3
  return {frames,still}
}
