// Excerpts of the print order, kept separate from the working order above the catalog.
import {artwork,pointer} from './illustrations.mjs'
const print=artwork('ex-print')
const check=t=>`<span class="ex-check" role="img" aria-label="${t('Saved','Gespeichert')}"><i></i><i></i><i></i><span>✓</span></span>`

function navigation(t){
  const tabs=[['overview',t('Overview','Übersicht')],['orders',t('Orders','Bestellungen')],['team',t('Team','Team')]]
  return `<div class="ex-nav">${tabs.map(([key,title])=>
    `<button data-find="${key}" aria-pressed="${key==='overview'}"><span>${title}</span>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>`
  ).join('')}</div>`
}

function details(t){
  const values=[
    [t('Order','Auftrag'),'018'],[t('Status','Status'),t('Draft','Entwurf')],
    [t('Product','Artikel'),t('Art prints','Kunstdrucke')],[t('Quantity','Menge'),'8','row'],
    [t('Unit price','Stückpreis'),t('€50','50 €')],[t('Total','Summe'),t('€400','400 €'),'total']
  ]
  return `<div class="ex-record">${values.map(([label,value,target])=>
    `<div><span>${label}:</span> <span class="ex-value"${target?` data-target="${target}"`:''}>${value}</span></div>`
  ).join('')}${pointer}</div>`
}

function printOrder(id,fixed,t){
  if(id==='actions'&&!fixed)return details(t)
  const discover=['reach','edit','actions'].includes(id)
  const saving=id==='saving',commit=id==='commit'
  const count=id==='undo'&&!fixed?11:id==='edit'||commit?10:saving?(fixed?10:9):8
  const price=t('€'+count*50,count*50+' €')
  const send=t('Send to print','Drucken')
  const draft=t('Draft','Entwurf')
  const printButton=`<button class="ex-button ex-send" data-send="${send}" data-cancel="${t('Cancel print job','Druck abbrechen')}">${send}</button>`
  const heading=`<span>${t('Print order','Druckauftrag')} · 018</span>`
  let top=heading+'<b>'+draft+'</b>'
  let bottom=`<span>${t('Total','Summe')}</span><b class="ex-total">${price}</b>`
  if(id==='quiet')top=navigation(t)
  if(id==='actions'){
    bottom=`<button class="ex-hit" data-find="total" aria-label="${t('Show printing options','Druckoptionen anzeigen')}"></button>
      ${printButton}
      <b class="ex-total">${price}</b>`
  }
  if(commit){
    top=`<span class="ex-status">${draft}</span><b class="ex-total">${price}</b>`
    const label=fixed?t('Quantity saves automatically.','Die App speichert die Menge automatisch.'):t('Demo only','Nur eine Demo')
    bottom=`<span>${label}</span>${printButton}`
  }
  if(id==='undo'){
    top=`<span>${fixed?t('↶ Change undone','↶ Rückgängig gemacht'):draft}</span><b class="ex-total">${price}</b>`
    bottom=fixed?`<span>8 → 11</span><span>11 → 8</span>`:
      `<span>${t('Enter quantity','Menge eingeben')}</span><span class="ex-input">11</span>`
  }
  const hint=fixed&&(saving||commit)?check(t):saving?'<span class="ex-delta">+1</span>':''
  const button=(key,symbol,label)=>discover||saving||commit
    ?`<button class="ex-${key}" data-step="${key==='plus'?1:-1}" aria-label="${label}">${symbol}</button>`
    :''
  const narrow=id==='reach'&&!fixed
  const reveal=discover?`<button class="ex-hit" data-find="${narrow?'number':'row'}" aria-label="${t('Show quantity controls','Mengenwahl anzeigen')}"></button>`:''
  const cue=discover||commit||saving||id==='quiet'?pointer:''
  return `<div class="ex-order">
    <div class="ex-top">${top}</div>
    <div class="ex-product">${narrow?'':reveal}
      <div class="ex-stack">${print}</div>
      <div class="ex-name">${t('Art prints','Kunstdrucke')}<span>${t('€50 each','50 € pro Stück')}</span></div>
      <div class="ex-quantity">${narrow?reveal:''}${button('plus','+',t('Add one print','Einen Druck mehr'))}
        ${hint}<b>${count}</b>${button('minus','−',t('Remove one print','Einen Druck weniger'))}
      </div>
    </div>
    <div class="ex-bottom">${bottom}</div>${cue}
  </div>`
}

function history(fixed,t){
  const cancel=t('Cancel print job','Druck abbrechen')
  return `<div class="ex-history">
    <div><span>${t('Action','Aktion')}</span><span>${t('Event','Ereignis')}</span></div>
    <div><span>${fixed?t('Send to print','Drucken'):cancel}</span><span>PrintJobQueued</span></div>
    <div>${fixed?`<span>${cancel}</span><span>PrintJobCancelled</span>`:''}</div>
  </div>`
}

function invitation(fixed,t){
  return `<div class="ex-decision">
    <div class="ex-title">${t('Join the studio','Dem Atelier beitreten')}</div>
    <div><span>${t('Command','Auftrag')}</span><b>${fixed?'Accept':'RecordAcceptance'}</b></div>
    <div><span>${t('Event','Ereignis')}</span><b>${fixed?'Accepted':'AcceptanceRecorded'}</b></div>
  </div>`
}

function settings(fixed,t){
  const values={auto:t('Auto','Automatisch'),light:t('Light','Hell'),dark:t('Dark','Dunkel')}
  const row=(name,choices)=>{
    const current=choices[0]
    const modes=choices.map(key=>`<span data-value="${key}"${key===current?'':' hidden'}>${values[key]}</span>`).join('')
    const state=fixed?`<span class="ex-mode">${modes}</span>`:`<span class="ex-mode">${values.dark}</span>`
    const tag=fixed?'button':'div'
    return `<${tag} class="ex-theme" data-mode="${current}"><span>${name}</span>${state}</${tag}>`
  }
  return `<div class="ex-settings">
    ${row(t('Two choices','Zwei Optionen'),['light','dark'])}
    ${row(t('Three choices','Drei Optionen'),['auto','light','dark'])}
  </div>`
}

function series(fixed,t){
  const dates=[7,14,21].map(day=>`<div class="ex-date${day===14?' ex-selected':''}">
    <span>${day}${t(' May','. Mai')}</span><b>${day===14?'11:00':'10:00'}</b>
  </div>`).join('')
  const choice=fixed?`<button class="ex-button" data-scope="one" aria-pressed="true">${t('14 May only','Nur 14. Mai')}</button>
      <button class="ex-button" data-scope="all" aria-pressed="false">${t('All 3 meetings','Alle 3 Termine')}</button>`:
    `<span class="ex-button">${t('Save','Speichern')}</span>`
  return `<div class="ex-series">
    <div class="ex-meeting">${t('Weekly meeting','Wöchentlicher Termin')}<span>10:00 → 11:00</span></div>
    <div class="ex-dates">${dates}</div>
    <div class="ex-options">${choice}</div>
  </div>`
}

export function orderScene(id,fixed,t){
  if(id==='history')return history(fixed,t)
  if(id==='decision')return invitation(fixed,t)
  if(id==='toggle')return settings(fixed,t)
  if(id==='scope')return series(fixed,t)
  if(!['reach','quiet','actions','edit','commit','saving','undo'].includes(id)){
    throw Error('Missing comparison for '+id)
  }
  return printOrder(id,fixed,t)
}
