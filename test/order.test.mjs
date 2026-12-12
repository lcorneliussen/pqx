import {test} from 'node:test'
import assert from 'node:assert/strict'
import {
  draft, read, offer, edit, preview, commit, record, represent,
  primary, statusOf, canRestore, scene, seek, trace, discover, displayedCount, rejectChange
} from '../src/order.mjs'

const decide = action => represent(record(commit(action)))

test('a failed save restores the last decision and leaves the attempted value available for retry', () => {
  const ten = decide(edit(draft(), 10))
  const change = edit(ten, 11)
  const request = commit(change)
  assert.equal(displayedCount(change), 11)
  assert.equal(displayedCount(request), 11)
  assert.equal(request.count, 10)
  const failed = rejectChange(request)
  assert.equal(displayedCount(failed), 10)
  assert.equal(failed.failed, 11)
  assert.equal(failed.events, ten.events)
  const saved = decide(edit(failed, failed.failed))
  assert.equal(saved.count, 11)
  assert.equal(saved.events.length, 2)
  assert.equal(saved.failed, undefined)
})

test('new choices appear only when found and existing choices stay in place', () => {
  const before = ['quantity', 'SendToPrint']
  const after = ['quantity', 'undo', 'RequestApproval']
  const first = discover([], before, ['SendToPrint'])
  assert.deepEqual(first, ['SendToPrint'])
  const both = discover(first, before, ['quantity'])
  assert.deepEqual(both, ['SendToPrint', 'quantity'])
  assert.equal(discover(both, before, []), both)
  const changed = discover(both, after, [])
  assert.deepEqual(changed, [null, 'quantity'])
  assert.deepEqual(discover(changed, after, ['undo']), ['undo', 'quantity'])
  assert.deepEqual(discover(changed, after, ['RequestApproval']), ['RequestApproval', 'quantity'])
})

test('three steps produce one quantity command and one server decision', () => {
  const eight = draft()
  const proposal = edit(edit(edit(eight, 9), 10), 11)
  assert.equal(proposal.proposed, 11)
  assert.equal(proposal.count, 8)
  assert.equal(proposal.command, undefined)
  assert.deepEqual(proposal.events, [])
  const request = commit(proposal)
  assert.equal(request.command, 'ChangeQuantity')
  assert.equal(request.count, 8)
  assert.equal(commit(request), request)
  const decision = record(request)
  assert.deepEqual(decision.events.map(e => e.type), ['QuantityChanged'])
  assert.equal(decision.count, 8)
  assert.equal(primary(decision), 'SendToPrint')
  const eleven = represent(decision)
  assert.equal(eleven.count, 11)
  assert.equal(primary(eleven), 'RequestApproval')
  assert.equal(statusOf(eleven), 'draft')
  assert.throws(() => record({...commit(preview(eleven, 'send')), command:'SendToPrint'}))
})

test('no change or an invalid quantity leaves the order alone', () => {
  for (const n of [null, 0, 100, 1.5, 8]) {
    const order = commit(edit(draft(), n))
    assert.equal(order.command, undefined)
    assert.equal(order.count, 8)
    assert.deepEqual(order.events, [])
  }
  assert.equal(primary(decide(edit(draft(), 10))), 'SendToPrint')
})

test('undo changes only the quantity and retains the original event', () => {
  const eleven = decide(edit(draft(), 11))
  assert.equal(canRestore(eleven), true)
  const restored = decide(preview(eleven, 'undo'))
  assert.equal(restored.count, 8)
  assert.equal(canRestore(restored), false)
  assert.deepEqual(restored.events.map(e => [e.from, e.quantity]), [[8, 11],[11, 8]])
})

test('sending, approving and withdrawing are independent of changing quantity', () => {
  const send = order => decide(preview(order, 'send'))
  const waiting = send(decide(edit(draft(), 11)))
  assert.equal(statusOf(waiting), 'waiting')
  assert.equal(edit(waiting, 8), waiting)
  const withdrawn = send(waiting)
  assert.equal(statusOf(withdrawn), 'draft')
  assert.equal(withdrawn.count, 11)
  const approved = decide(preview(waiting, 'approve'))
  assert.equal(statusOf(approved), 'approved')
  const queued = send(approved)
  assert.equal(statusOf(queued), 'queued')
  const cancelled = send(queued)
  assert.equal(cancelled.count, 11)
  assert.deepEqual(cancelled.events.map(e => e.type), [
    'QuantityChanged', 'ApprovalRequested', 'OrderApproved', 'PrintJobQueued', 'PrintJobCancelled'
  ])
})

test('both branches loop through all six moments and the reversal', () => {
  for (const name of ['quantity', 'print', 'approval']) {
    const frames = scene(name)
    const steps = frames.map(f => f.order.step + 1)
    assert.deepEqual(steps.filter((v, i) => v !== steps[i - 1]), [1,2,3,4,5,6,1,2,3,4,5,6,1])
    let index = 0
    for (const step of [2,1,2,3,4,5,0,1,2,3,4,5,0]) {
      const previous = frames[index].order
      index = seek(frames, index, step)
      const current = frames[index].order
      assert.equal(current.step, step)
      if (step === 0) assert.deepEqual(current, read(previous))
    }
    assert.equal(frames[index].order.count, frames[0].order.count)
    assert.equal(frames[index].order.events.length, frames[0].order.events.length + 2)
  }
})

test('the animated pointer only visits the order, never the reader’s controls', () => {
  const targets = new Set(['prints', 'plus', 'send', 'undo', 'approve'])
  for (const name of ['quantity', 'print', 'approval', 'undo']) {
    const path = scene(name).map(frame => frame.aim).filter(Boolean)
    for (const target of path) assert.ok(targets.has(target), target)
    if (name === 'quantity') {
      assert.deepEqual(path.slice(0, 2), ['prints', 'plus'])
      assert.equal(scene(name).find(frame => frame.aim === 'prints').order.step, 1)
    }
  }
})

test('the trace fills in as each step runs and releases the previous result on a new action', () => {
  const start = draft()
  const action = edit(start, 11)
  const command = commit(action)
  const event = record(command)
  const updated = represent(event)
  const shown = o => Object.entries(trace(o)).filter(([,v])=>v !== undefined).map(([k])=>k)
  assert.deepEqual(shown(start), ['source'])
  assert.deepEqual(shown(offer(start,'quantity')), ['source'])
  assert.equal(trace(edit(start,null)).action.to, null)
  assert.deepEqual(shown(action), ['source', 'action'])
  assert.deepEqual(shown(command), ['source', 'action', 'command'])
  assert.deepEqual(shown(event), ['source', 'action', 'command', 'event'])
  assert.deepEqual(shown(updated), ['source', 'action', 'command', 'event', 'result'])
  assert.equal(trace(updated).source.count, 8)
  assert.equal(trace(updated).result.count, 11)
  assert.equal(trace(read(updated)).event, 'QuantityChanged')
  assert.equal(trace(read(updated)).source.count, 11)
  assert.equal(trace(read(updated)).action.origin.count, 8)
  assert.equal(trace(offer(updated,'undo')).action.to, 11)
  assert.deepEqual(shown(preview(updated, 'undo')), ['source', 'action'])
  assert.equal(trace(preview(updated, 'undo')).action.to, 8)
})

test('a new action keeps its own starting point through the server decision and the next read', () => {
  const eleven = decide(edit(draft(), 11))
  const request = preview(eleven, 'send')
  const waiting = decide(request)
  const approval = preview(waiting, 'approve')
  const approved = decide(approval)
  assert.equal(trace(request).action.intent, 'RequestApproval')
  assert.equal(trace(request).command, undefined)
  assert.equal(trace(waiting).result.status, 'waiting')
  assert.equal(trace(approval).action.intent, 'Approve')
  assert.equal(trace(approval).event, undefined)
  assert.equal(trace(approved).source.status, 'waiting')
  assert.equal(trace(approved).event, 'OrderApproved')
  assert.equal(trace(read(approved)).source.status, 'approved')
  assert.equal(trace(read(approved)).action.origin.status, 'waiting')
})
