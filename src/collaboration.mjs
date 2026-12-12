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
  const view = (title,editable) => `<div class="co-view">
    <div>${title}</div>
    <div class="co-proof">${art}${t('8 prints','8 Drucke')}
      ${editable ? `<span class="co-keep">${t('Edit','Bearbeiten')}</span>` : `<span>${t('View only','Nur lesen')}</span>`}
    </div>
  </div>`
  return `<div class="co-views">${view(t('Your preview','Deine Vorschau'),!fixed)}
    ${view(t('Mira’s view','Miras Ansicht'),false)}</div>`
}

function second(fixed,t){
  const studio = icon('M3 21V10l9-7 9 7v11H3Zm6 0v-8h6v8')
  const museum = icon('M2 9h20L12 3 2 9Zm3 3v6m7-6v6m7-6v6M2 21h20')
  return `<div class="co-title">${t('Mira’s organizations','Miras Organisationen')}</div>
    <div class="co-row"><span class="co-person">${studio}Atelier</span>${t('Owner','Inhaberin')}</div>
    <div class="co-row"><span class="co-person">${museum}Museum</span>
      ${fixed ? t('Viewer','Betrachterin') : `<span class="co-error">${t('Leave Atelier first','Erst Atelier verlassen')}</span>`}
    </div>`
}

function links(fixed,t){
  const bookmark = icon('M5 3h14v18l-7-5-7 5V3Z')
  const from = t('/p/18/coast','/p/18/kueste')
  const to = t('/p/18/sunset','/p/18/abendrot')
  const page = fixed ? art + t('Sunset','Abendrot')
    : `<span class="co-error">404</span>${t('Page not found','Seite nicht gefunden')}`
  return `<div class="co-bookmark">${bookmark}${t('Bookmark','Lesezeichen')}<span class="co-address">${from}</span></div>
    <div class="co-window"><div class="co-location">${icon('M20 12H4m7-7-7 7 7 7')}<span class="co-address">${fixed?to:from}</span></div>
      <div class="co-page">${page}</div>
    </div>`
}

const scenes = {conflict,share,recipient,second,links}

export function collaborationScene(id, fixed, t){
  return `<div class="co-scene" aria-hidden="true">${scenes[id](fixed,t)}</div>`
}
