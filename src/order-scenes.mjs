// Excerpts of the print order, kept separate from the working order above the catalog.
const pointer=`<svg class="ex-pointer" viewBox="0 0 36 44"><path d="M2 2L5 34 13 25 21 41 29 37 21 22 34 21Z" fill="#192523" stroke="white" stroke-width="3" stroke-linejoin="round"/><g><circle cx="18" cy="22" r="11"/><circle cx="18" cy="22" r="17"/></g></svg>`
const print=`<svg class="ex-print" viewBox="0 0 53 66">
  <rect width="53" height="66" fill="#fed392"/><circle cx="32" cy="21" r="13" fill="#e5542e"/>
  <path d="M0 37Q19 22 53 32V66H0Z" fill="#eb8850"/><path d="M0 42Q28 44 53 32V66H0Z" fill="#659891"/>
  <path d="M0 42Q40 50 53 63V66H0Z" fill="#163f40"/><path d="M28 42h14m-19 4h16m-7 4h13" stroke="#ffedc5"/>
</svg>`

const check=t=>`<span class="ex-check" role="img" aria-label="${t('Saved','Gespeichert')}"><i></i><i></i><i></i><span>✓</span></span>`

function navigation(t){
  const tabs=[['overview',t('Overview','Übersicht')],['orders',t('Orders','Bestellungen')],['team',t('Team','Team')]]
  return `<div class="ex-nav">${tabs.map(([key,title])=>
    `<button data-find="${key}" aria-pressed="${key==='overview'}"><span>${title}</span>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>`
  ).join('')}</div>`
}

function editForm(t){
  return `<div class="ex-form">
    <div><span>${t('Product','Artikel')}</span><span class="ex-field">${t('Art prints','Kunstdrucke')}<span>⌄</span></span></div>
    <div><span>${t('Quantity','Menge')}</span><span class="ex-field" data-target="row">8</span></div>
    <div><span>${t('Unit price','Stückpreis')}</span><span class="ex-field">${t('€50','50 €')}</span></div>
    <div><span>${t('Status','Status')}</span><span class="ex-field" data-target="total">${t('Draft','Entwurf')}<span>⌄</span></span></div>
    <span class="ex-button">${t('Save','Speichern')}</span>${pointer}
  </div>`
}

function printOrder(id,fixed,t){
  if(id==='actions'&&!fixed)return editForm(t)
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
  const show=t('Show notes','Notizen anzeigen')
  const alerts=t('Alerts','Hinweise')
  const on=t('On','An'),off=t('Off','Aus')
  const list=t('List','Liste'),grid=t('Grid','Raster')
  const check='<i class="ex-tick" aria-hidden="true">✓</i>'
  const notes=fixed?`<button class="ex-setting ex-label" role="checkbox" aria-checked="true">${check}${show}</button>`
    :`<span class="ex-setting">${show}</span>`
  const notifications=fixed?`<button class="ex-setting ex-alert" aria-label="${alerts}" role="switch" aria-checked="false">
      <i class="ex-switch"></i><span data-on="${on}" data-off="${off}">${off}</span></button>`
    :`<span class="ex-setting">${off}</span>`
  const view=fixed?`<button aria-pressed="true">${check}${list}</button><button aria-pressed="false">${check}${grid}</button>`
    :`<span>${list}</span><span>${grid}</span>`
  return `<div class="ex-settings">
    <div><span>${t('Notes','Notizen')}</span>${notes}</div>
    <div><span>${alerts}</span>${notifications}</div>
    <div><span>${t('View','Ansicht')}</span><span class="ex-setting ex-pair">${view}</span></div>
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

function appearance(fixed,t){
  const modes=[t('Auto','Automatisch'),t('Light','Hell'),t('Dark','Dunkel')]
  const icons=[
    '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/>',
    '<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
    '<path d="M21 15A10 10 0 0 1 9 3a10 10 0 1 0 12 12Z"/>'
  ]
  const mode=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">${icons[i]}</svg>${modes[i]}`
  const choices=modes.map((_,i)=>`<span>${mode(i)}</span>`).join('')
  return `<div class="ex-appearance">
    <div class="ex-mode">${fixed?mode(2)+pointer:mode(0)+'<span>⌄</span>'}</div>
    <div class="ex-choices">${choices}${fixed?'':pointer}</div>
  </div>`
}

export function orderScene(id,fixed,t){
  if(id==='history')return history(fixed,t)
  if(id==='decision')return invitation(fixed,t)
  if(id==='theme')return appearance(fixed,t)
  if(id==='toggle')return settings(fixed,t)
  if(id==='scope')return series(fixed,t)
  if(!['reach','quiet','actions','edit','commit','saving','undo'].includes(id)){
    throw Error('Missing comparison for '+id)
  }
  return printOrder(id,fixed,t)
}
