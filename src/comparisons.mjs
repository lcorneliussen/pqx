import {gettingStartedScene} from './getting-started.mjs'
import {collaborationScene} from './collaboration.mjs'
import {orderScene} from './order-scenes.mjs'

const escape = text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

function scene(id,fixed,t,recipe){
  if(recipe)return `<div class="recipe">
    <div class="recipe-tools"><b>${escape(recipe.app)}</b><span>${escape(recipe.print)}</span></div>
    <strong>${escape(recipe.title)}</strong>
    <div>${escape(recipe.lemons)}<small>${escape(recipe.note)}</small>${escape(recipe.sugar)}</div>
  </div>`
  if(['canvas','slides','paging'].includes(id))return gettingStartedScene(id,fixed,t)
  if(['conflict','share','recipient','second','links'].includes(id))return collaborationScene(id,fixed,t)
  return orderScene(id,fixed,t)
}

// Each illustration and its caption also work as an ordinary pair without JavaScript.
export function compare({id,title,before,after,recipe},t){
  const example = (fixed,copy)=>{
    const side=fixed?'after':'before'
    const label=fixed?t('After','Nachher'):t('Before','Vorher')
    const illustration=scene(id,fixed,t,recipe)
    return `<div class="proof-scene ${side}-scene" aria-hidden="true"${illustration.includes('<button')?' inert':''}>${illustration}</div>
      <p class="proof-note" id="${side}-${id}"><b>${label}</b> ${escape(copy)}</p>`
  }
  return `<div class="proof-block" data-example="${id}" role="group" aria-labelledby="compare-${id}">
    <div class="proof-heading">
      <h4 id="compare-${id}">${escape(title)}</h4>
      <button type="button" class="flip" hidden>
        <span>${t('Show the fix','Lösung zeigen')} →</span><span>← ${t('Show before','Vorher zeigen')}</span>
      </button>
    </div>
    <div class="proof">
      ${example(false,before)}
      ${example(true,after)}
      <div class="proof-bar" aria-hidden="true" hidden>
        <svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10l-5 5 5 5m6-10 5 5-5 5"/></svg>
      </div>
      <input type="range" class="wipe" min="0" max="100" value="0" aria-label="${t('Compare before and after','Vorher und nachher vergleichen')}" hidden>
    </div>
  </div>`
}
