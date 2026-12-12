// Excerpts of the print order, kept separate from the working order above the catalog.
const pointer=`<svg class="ex-pointer" viewBox="0 0 36 44"><path d="M2 2L5 34 13 25 21 41 29 37 21 22 34 21Z" fill="#192523" stroke="white" stroke-width="3" stroke-linejoin="round"/></svg>`
const print=`<svg class="ex-print" viewBox="0 0 53 66">
  <rect width="53" height="66" fill="#fed392"/><circle cx="32" cy="21" r="13" fill="#e5542e"/>
  <path d="M0 37Q19 22 53 32V66H0Z" fill="#eb8850"/><path d="M0 42Q28 44 53 32V66H0Z" fill="#659891"/>
  <path d="M0 42Q40 50 53 63V66H0Z" fill="#163f40"/><path d="M28 42h14m-19 4h16m-7 4h13" stroke="#ffedc5"/>
</svg>`

function quantity(id,fixed){
  if(id==='edit')return 9
  if(id==='saving')return fixed?10:9
  if(id==='scope'||id==='commit'||(id==='undo'&&!fixed))return 11
  return 8
}

function printOrder(id,fixed,t){
  const count=quantity(id,fixed)
  const price=t('€'+count*50,count*50+' €')
  const overArt=['reach','actions'].includes(id)
  const controls=id==='edit'||(fixed&&['align','reach','actions'].includes(id))
  const send=t('Send to print','Drucken')
  const approval=t('Request approval','Freigabe anfragen')
  const draft=t('Draft','Entwurf')
  const heading=`<span>${t('Print order','Druckauftrag')} · 018</span>`
  let top=heading+'<b>'+draft+'</b>'
  let bottom=`<span>${t('Total','Summe')}</span><b class="ex-total">${price}</b>`
  let hint=''
  if(id==='quiet'||id==='actions'){
    const available=id==='quiet'||fixed
    top=`<div class="ex-choice">${available?t('Change quantity','Menge ändern'):''}</div>
         <div class="ex-choice">${available?send:''}</div>`
    if(!available)top=heading+'<b>'+draft+'</b>'
    bottom=`<b class="ex-total">${price}</b><span class="ex-button">${send}${id==='quiet'?pointer:''}</span>`
  }
  if(id==='commit'){
    top=`<span>${draft}</span><b class="ex-total">${price}</b>`
    bottom=fixed?`<span>${t('Quantity saves automatically.','Die App speichert die Menge automatisch.')}</span>
      <span class="ex-button">${approval}</span>`:
      `<span>${t('Demo only','Nur eine Demo')}</span><span class="ex-button">${send}</span>`
  }
  if(id==='saving'||id==='commit'){
    if(fixed)hint=`<span class="ex-check">✓</span>`
    else if(id==='saving')hint='<span class="ex-delta">+1</span>'
  }
  if(id==='scope'){
    top=`<span>${fixed?t('Awaiting approval','Wartet auf Freigabe'):''}</span><b class="ex-total">${price}</b>`
    bottom=fixed?`<span>${t('Mira has your request.','Mira hat deine Anfrage.')}</span>
      <span class="ex-button">${t('Withdraw request','Zurückziehen')}</span>`:
      `<span></span><span class="ex-button">${t('Submitted','Abgeschickt')} ✓</span>`
  }
  if(id==='undo'){
    top=`<span>${fixed?t('↶ Change undone','↶ Rückgängig gemacht'):draft}</span><b class="ex-total">${price}</b>`
    bottom=fixed?`<span>8 → 11</span><span>11 → 8</span>`:
      `<span>${t('Enter quantity','Menge eingeben')}</span><span class="ex-input">11</span>`
  }
  return `<div class="ex-order">
    <div class="ex-top">${top}</div>
    <div class="ex-product">
      <div class="ex-stack">${print}${overArt?pointer:''}</div>
      <div class="ex-name">${t('Art prints','Kunstdrucke')}<span>${t('€50 each','50 € pro Stück')}</span></div>
      <div class="ex-quantity">
        ${controls?`<span class="ex-plus">+${id==='edit'?pointer:''}</span>`:''}
        ${hint}<b>${count}</b>
        ${controls?'<span class="ex-minus">−</span>':''}
      </div>
    </div>
    <div class="ex-bottom">${bottom}</div>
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

function notes(fixed,t){
  return `<div class="ex-notes">
    <div class="ex-toggle">${fixed?'<span>✓</span>':''}${t('Show notes','Notizen anzeigen')}</div>
    <div class="ex-note">${print}<span>${t('Print on matte paper.','Auf mattem Papier drucken.')}</span></div>
  </div>`
}

function appearance(fixed,t){
  const modes=[t('Auto','Automatisch'),t('Light','Hell'),t('Dark','Dunkel')]
  const icons=['◐','☀','☾']
  const choices=modes.map((m,i)=>`<span><b>${icons[i]}</b>${m}</span>`).join('')
  return `<div class="ex-appearance">
    ${fixed?`<div class="ex-mode"><b>☾</b>${modes[2]}${pointer}</div>`:
      `<div class="ex-mode"><b>◐</b>${modes[0]} ﹀</div>`}
    <div class="ex-choices">${choices}${fixed?'':pointer}</div>
  </div>`
}

export function orderScene(id,fixed,t){
  if(id==='history')return history(fixed,t)
  if(id==='decision')return invitation(fixed,t)
  if(id==='theme')return appearance(fixed,t)
  if(id==='toggle')return notes(fixed,t)
  if(!['align','reach','quiet','actions','edit','commit','saving','scope','undo'].includes(id)){
    throw Error('Missing comparison for '+id)
  }
  return printOrder(id,fixed,t)
}
