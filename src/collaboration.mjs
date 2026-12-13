const art = `<svg class="co-print" viewBox="0 0 53 66">
  <rect width="53" height="66" fill="#fed392"/><circle cx="32" cy="21" r="13" fill="#e5542e"/>
  <path d="M0 37Q19 22 53 32V66H0Z" fill="#eb8850"/><path d="M0 42Q28 44 53 32V66H0Z" fill="#659891"/>
  <path d="M0 42Q40 50 53 63V66H0Z" fill="#163f40"/><path d="M28 42h14m-19 4h16m-7 4h13" stroke="#ffedc5"/>
</svg>`

const icon = d => `<svg class="co-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`

function conflict(fixed,t){
  const edit = (name,time,overwritten) => `<div class="co-row co-edit">
    <span class="co-person"><span class="co-badge">${name[0]}</span>${name}</span>
    <span class="co-time${overwritten?' co-lost':''}">${time}</span>
    ${fixed ? `<span class="co-keep">${t('Keep','Behalten')}</span>` : overwritten
      ? `<span class="co-error">${t('Overwritten','Überschrieben')}</span>`
      : `<span class="co-saved">✓ ${t('Saved','Gespeichert')}</span>`}
  </div>`
  return `<div class="co-title">${t('Pickup time','Abholzeit')}</div>
    ${edit(t('You','Du'),'10:00',!fixed)}${edit('Mira','11:00',false)}`
}

function share(fixed,t){
  const field = fixed
    ? `<span class="co-address">/s/8Nk4</span><span class="co-action">${t('Copy link','Link kopieren')}</span>`
    : t('Email address','E-Mail-Adresse')
  const actions = fixed
    ? `<span class="co-setting">${t('View only','Nur lesen')}${icon('m6 9 6 6 6-6')}</span>
       <span class="co-error">${t('Revoke','Sperren')}</span>`
    : `<span class="co-action">${t('Create account','Konto erstellen')}</span>`
  return `<div class="co-title">${t('Share print order','Druckauftrag teilen')}</div>
    <div class="co-field">${field}</div><div class="co-actions">${actions}</div>`
}

function recipient(fixed,t){
  const eye=icon('M2 12q10-16 20 0-10 16-20 0Zm10-3a3 3 0 1 0 .01 6A3 3 0 0 0 12 9')
  const view = owner => `<div class="co-view">
    <div>${owner?t('Your preview','Deine Vorschau'):t('Mira’s screen','Miras Bildschirm')}</div>
    <div class="co-proof">
      ${owner && fixed ? `<div class="co-preview">${eye}${t('Previewing a shared link','Vorschau des Freigabelinks')}</div>` : ''}
      ${art}<span class="co-summary">${t('8 prints','8 Drucke')}</span>
      ${owner && !fixed ? `<span class="co-keep">${t('Edit','Bearbeiten')}</span>` : `<span>${t('View only','Nur lesen')}</span>`}
    </div>
  </div>`
  return `<div class="co-views">${view(true)}${view(false)}</div>`
}

function second(fixed,t){
  const studio = icon('M3 21V10l9-7 9 7v11H3Zm6 0v-8h6v8')
  const museum = icon('M2 9h20L12 3 2 9Zm3 3v6m7-6v6m7-6v6M2 21h20')
  return `<div class="co-title co-person"><span class="co-badge">M</span>Mira</div>
    <div class="co-row"><span class="co-person">${studio}Atelier</span><span class="co-role">${t('Owner','Inhaberin')}</span></div>
    <div class="co-row"><span class="co-person">${museum}Museum</span>
      ${fixed ? `<span class="co-role">${t('Viewer','Betrachterin')}</span>` : `<span class="co-error">${t('Leave Atelier first','Erst Atelier verlassen')}</span>`}
    </div>`
}

function links(fixed,t){
  const oldName=t('Coast','Küste'),newName=t('Sunset','Abendrot')
  const bookmark=icon('M5 3h14v18l-7-5-7 5V3Z')
  const rename=icon('M3 12h17m-6-6 6 6-6 6')
  const file=icon('M6 3h8l5 5v13H5V3h1m8 0v5h5m-9 4 4 5m0-5-4 5')
  const address=updated=>`<span class="co-address">/p/<b>18</b>/${updated?t('sunset','abendrot'):t('coast','kueste')}</span>`
  return `<div class="co-rename">${art}<s>${oldName}</s>${rename}<strong>${newName}</strong></div>
    <div class="co-window">
      <div class="co-bookmark">${bookmark}${t('Old bookmark','Altes Lesezeichen')}${address(false)}</div>
      <div class="co-location">${icon('M12 3v17m-6-6 6 6 6-6')}${address(fixed)}</div>
      <div class="co-page">${fixed ? art+newName :
        `<span class="co-error">${file}404</span>${t('Page not found','Seite nicht gefunden')}`}</div>
    </div>`
}

const scenes = {conflict,share,recipient,second,links}

export function collaborationScene(id, fixed, t){
  return `<div class="co-scene" aria-hidden="true">${scenes[id](fixed,t)}</div>`
}
