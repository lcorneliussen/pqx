const timeline = gsap.timeline({paused: true})
const stages = document.querySelectorAll('#cycle .phase-button')
gsap.set('[data-paired]', {'--lit': '0%'})
for (const [index, cue] of cues.entries()) {
  const pair = [document.getElementById(cue.id), stages[cue.stage - 1]]
  const next = cues[index + 1]
  const fade = {duration: 0.32, ease: 'sine.inOut'}
  timeline.to(pair, {...fade, '--lit': '100%'}, cue.time - 0.2)
  timeline.to(pair, {...fade, '--lit': '0%'}, next ? next.time - 0.2 : duration - fade.duration)
  if (cue.stage === stages.length && next?.stage === 1) {
    timeline.fromTo('.back', {'--trace': '115%'}, {'--trace': '-35%', duration: 0.6, ease: 'none'}, next.time - 0.56)
  }
}
window.__timelines = {cycle: timeline}
