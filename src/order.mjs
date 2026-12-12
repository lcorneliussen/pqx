export const valid = n => Number.isInteger(n) && n >= 1 && n <= 99
export const needsApproval = n => n * 50 > 500

export function draft(count = 8) {
  return {count, events: [], step: 0}
}

// The draft can show an edit before the server decides. Keep its saved state intact.
export function displayedCount(order) {
  const changing = order.choice === 'quantity' || order.step >= 3
  return changing && valid(order.proposed) ? order.proposed : order.count
}

export function current(order) {
  return order.events.at(order.step === 4 ? -2 : -1)
}

export function statusOf(order) {
  return current(order)?.next ?? 'draft'
}

export function primary(order) {
  switch (statusOf(order)) {
    case 'draft': return needsApproval(order.count) ? 'RequestApproval' : 'SendToPrint'
    case 'waiting': return 'Withdraw'
    case 'approved': return 'SendToPrint'
    case 'queued': return 'CancelPrint'
  }
}

// Keep each discovery in place when another action becomes unavailable.
export function discover(previous, available, seen) {
  const slots = previous.map(name => available.includes(name) ? name : null)
  for (const name of seen) {
    if (!available.includes(name) || slots.includes(name)) continue
    const gap = slots.indexOf(null)
    if (gap === -1) slots.push(name)
    else slots[gap] = name
  }
  return slots.length === previous.length && slots.every((name, i) => name === previous[i]) ? previous : slots
}

export function canRestore(order) {
  const last = current(order)
  return last?.type === 'QuantityChanged' && !last.undo
}

export function read(order) {
  return {count: order.count, events: order.events, step: 0}
}

export function offer(order, choice) {
  return {...read(order), step: 1, choice}
}

export function preview(order, choice, quantity) {
  const action = {...offer(order, choice), step: 2}
  if (choice === 'quantity') action.proposed = quantity
  if (choice === 'undo') action.proposed = current(order).from
  return action
}

export function edit(order, quantity, typing = false) {
  if (statusOf(order) !== 'draft' || order.step === 3 || order.step === 4) return order
  if (quantity === order.count) return offer(order, 'quantity')
  return {...preview(order, 'quantity', quantity), typing}
}

function intentOf(action) {
  switch (action.choice) {
    case 'quantity':
    case 'undo': return 'ChangeQuantity'
    case 'approve': return 'Approve'
    case 'send': return primary(action)
  }
}

export function commit(action) {
  if (action.step !== 2) return action
  const command = intentOf(action)
  if (!command) return action
  if (command === 'ChangeQuantity' && (!valid(action.proposed) || action.proposed === action.count)) return action
  return {...action, step: 3, command, typing: false}
}

export function rejectChange(order) {
  if (order.command !== 'ChangeQuantity') throw Error('Expected a quantity change')
  return {...read(order), failed: order.proposed}
}

// The simulated server checks the request and appends its decision.
const decisions = {
  draft: {
    ChangeQuantity: ['QuantityChanged', 'draft'],
    RequestApproval: ['ApprovalRequested', 'waiting'],
    SendToPrint: ['PrintJobQueued', 'queued']
  },
  waiting: {Withdraw: ['RequestWithdrawn', 'draft'], Approve: ['OrderApproved', 'approved']},
  approved: {SendToPrint: ['PrintJobQueued', 'queued']},
  queued: {CancelPrint: ['PrintJobCancelled', 'draft']}
}
export function record(order) {
  const {command, count, proposed, events} = order
  const status = statusOf(order)
  const quantity = command === 'ChangeQuantity' ? proposed : count
  if (order.step !== 3 || !valid(quantity) || !decisions[status][command] ||
      (status === 'draft' && command !== 'ChangeQuantity' && command !== primary(order))) {
    throw Error('Invalid order command')
  }
  const [type, next] = decisions[status][command]
  const event = {type, next, quantity, command, from: count, undo: order.choice === 'undo'}
  return {...order, events: [...events, event], step: 4, command: undefined}
}

export function represent(order) {
  const last = order.events.at(-1)
  return {count: last.quantity, events: order.events, step: 5, choice: order.choice}
}

export function undoChoice(order) {
  if (canRestore(order)) return 'undo'
  if (['waiting', 'queued'].includes(statusOf(order))) return 'send'
}

// Playback and manual edits share the decisions. Seeking only changes the illustration.
export function timeline(start = draft(), choice = 'quantity', target) {
  const frames = []
  function add(order, ms, aim = '') { frames.push({order, ms, aim}) }
  function lap(initial, branch) {
    const source = read(initial)
    add(source, 2000)
    const options = offer(source, branch)
    // The pointer acts on the order. The reader controls the diagram.
    const control = branch === 'quantity' ? 'plus' : branch
    if (branch === 'quantity') add(options, 1150, 'prints')
    add(options, branch === 'quantity' ? 1600 : 2750, control)
    let action
    if (branch === 'quantity') {
      const proposed = valid(target) && target !== source.count ? target : source.count === 11 ? 8 : 11
      if (source.count === 8 && proposed === 11) {
        add(edit(source, 9), 520, 'plus')
        add(edit(source, 10), 520, 'plus')
      }
      action = edit(source, proposed)
    } else action = preview(source, branch)
    add(action, 2100, control)
    const request = commit(action)
    add(request, 1650)
    const decision = record(request)
    add(decision, 1750)
    const result = represent(decision)
    add(result, 2300)
    return result
  }
  const result = lap(start, choice)
  const reverse = undoChoice(result)
  const end = reverse ? lap(result, reverse) : result
  add(read(end), 0)
  return frames
}

export function seek(frames, index, step) {
  if (step === 0 && frames[index].order.step === 5) return index + 1
  let first = index
  while (first > 0 && frames[first].order.step !== 0) first--
  if (first === frames.length - 1 && step > 0) first = 0
  let at = first
  while (frames[at].order.step !== step) at++
  if (step === 2) while (frames[at + 1]?.order.step === step) at++
  return at
}

// Named scenes let a principle link straight to the relevant moment.
export function scene(name) {
  const eight = draft()
  if (name === 'quantity' || name === 'failure') return timeline(eight)
  if (name === 'print') return timeline(eight, 'send')
  const eleven = represent(record(commit(edit(eight, 11))))
  if (name === 'approval') return timeline(eleven, 'send')
  if (name === 'undo') return timeline(eleven, 'undo')
}


// A completed line always gets its affordance from the decision that produced it.
// The order's current primary action can already be something else.
function describeAction(intent, from, to, undo) {
  const affordance = intent === 'ChangeQuantity' ? (undo ? 'undo' : 'quantity') :
    intent === 'Approve' ? 'approve' : intent
  return {intent, affordance, from, to, undo}
}

function completed(events, index) {
  if (index < 0) return
  const {from, quantity, next, command, type, undo} = events[index]
  return {
    source: {count: from, status: events[index-1]?.next ?? 'draft'},
    action: describeAction(command, from, quantity, undo),
    command,
    event: type,
    result: {count: quantity, status: next}
  }
}

export function history(order) {
  const {step, count, events, choice, proposed} = order
  // The event arrives in step five. Its result completes the line in step six.
  const length = events.length - (step === 4 ? 1 : 0)
  const last = completed(events, length - 1)
  const leaving = step === 5 ? completed(events, length - 2) : undefined
  const active = {source: {count, status: statusOf(order)}}
  if (step === 4) {
    const {action, command, event} = completed(events, length)
    Object.assign(active, {action, command, event})
  } else if (step === 2 || step === 3) {
    active.action = describeAction(intentOf(order), count, proposed === undefined ? count : proposed, choice === 'undo')
    if (step === 3) active.command = order.command
  }
  return {leaving, last, active}
}
