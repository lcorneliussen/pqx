const icons={
  pointer:'M5 3l14 10-7 1-4 6Z',
  pen:'M4 20l1-5L17 3l4 4L9 19Zm10-14 4 4',
  image:'M3 4h18v16H3zM3 16l5-5 5 5 3-3 5 5M16 8h.1',
  text:'M4 7V4h16v3m-8-3v16m-4 0h8',
  next:'M9 5l7 7-7 7',
  prev:'M15 5l-7 7 7 7'
}
const icon=name=>`<svg class="gs-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`

function canvas(fixed,t){
  const steps=[t('Create an account','Konto anlegen'),t('Set up a team','Team einrichten'),t('Skip the tour','Einführung überspringen')]
  return `<div class="gs-board">
    <div class="gs-pens">${['pointer','pen','text','image'].map(icon).join('')}</div>
    ${fixed?`<svg class="gs-sketch" viewBox="0 0 330 138" fill="none">
      <path d="M7 105C42 88 102 26 110 39S51 117 67 118C91 122 165 17 184 29S129 123 161 108Q206 87 263 78"
        stroke="var(--green)" stroke-width="4" stroke-linecap="round"/>
      <g transform="translate(263 78) rotate(-49)" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round">
        <path d="M0 0l15-6h60a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H15Z" fill="var(--card)"/>
        <path d="M15-6h48V6H15z" fill="var(--green)"/>
        <path d="M0 0l6-2v4Z" fill="var(--ink)"/>
      </g>
    </svg>`:`<div class="gs-setup">${steps.map((step,i)=>
      `<div><span>${i+1}</span>${step}${i===0?icon('next'):''}</div>`).join('')}</div>`}
  </div>`
}

function slides(fixed,t){
  const title=t('A day at the lake','Ein Tag am See')
  if(!fixed){
    const labels=[t('Slides','Folien'),t('Text Boxes','Textfelder'),t('Images','Bilder')]
    return `<div class="gs-tables">
      <div class="gs-tabs">${labels.map(label=>`<span>${label}</span>`).join('')}</div>
      ${[title,t('Directions','Anfahrt'),t('Packing list','Packliste')].map((text,i)=>
        `<div class="gs-cell"><span>${t('Slide','Folie')} ${i+1}</span>${text}${icon('pen')}</div>`).join('')}
    </div>`
  }
  return `<div class="gs-slide">
    <svg viewBox="0 0 600 222" preserveAspectRatio="xMidYMax slice">
      <rect width="600" height="222" fill="var(--soft)"/>
      <circle cx="360" cy="133" r="28" fill="var(--hot)"/>
      <path d="M0 81L104 148L173 112L281 159L340 144L370 151L492 98L532 118L600 69V170H0Z" fill="color-mix(in srgb,var(--green) 32%,var(--soft))"/>
      <path d="M0 116L94 156L154 136L265 169H0ZM600 99L488 147L445 135L359 169H600Z" fill="var(--green)"/>
      <path d="M0 171H600V222H0Z" fill="var(--green)" opacity=".2"/>
      <path d="M239 180h143m-95 9h52m-30 9h60m-136 9h83" stroke="var(--card)" stroke-width="3"/>
      <path d="M0 152l186 26-67 8 153 38H0ZM600 152l-154 25 86 13-145 34h213Z" fill="var(--ink)"/>
    </svg>
    <div class="gs-title"><span></span>${title}<span></span></div>
  </div>`
}

const prints=[
  ['Red sun','Rote Sonne','M0 26L26 15 64 29V40H0Z','A3'],
  ['Headland','Kap','M0 4L23 10 34 31H64V40H0Z','A4'],
  ['High peaks','Hohe Gipfel','M0 40L23 6 36 22 47 12 64 34V40Z','A3'],
  ['A day at the lake','Ein Tag am See','M0 11L26 25 64 10V24L36 27 64 39V40H0Z','A2'],
  ['Still waters','Stilles Wasser','M0 30Q17 23 32 30T64 30V40H0Z','A4'],
  ['Morning mist','Morgennebel','M0 19L42 25 64 13V40H0Z','A3'],
  ['Islands','Inseln','M0 35L12 23 25 35 48 18 64 30V40H0Z','A2']
]

function paging(fixed,t){
  const rows=prints.slice(0,fixed?prints.length:4).map(([en,de,path,size],i)=>
    `<div class="gs-item${i===3||i===4?' gs-neighbours':''}"><span>${22+i}</span>
      <svg viewBox="0 0 64 40" fill="var(--soft)">
        <rect width="64" height="40"/>
        <circle cx="${i%2?40:32}" cy="${i===4?20:14}" r="9" fill="var(--hot)"/>
        <path d="${path}" fill="var(--green)"/>
      </svg>
      ${t(en,de)}<span>${size}</span>
    </div>`).join('')
  const pages=`<div class="gs-pages">
      <span>${t('1–25 of 12,480','1–25 von 12.480')}</span>
      <span class="gs-prev">${icon('prev')}${t('Previous','Zurück')}</span>
      <span class="gs-numbers"><b>1</b><span>2</span><span>3</span><span>…</span><span>500</span></span>
      <span class="gs-next">${t('Next','Weiter')}${icon('next')}</span>
    </div>`
  return `<div class="gs-list" tabindex="-1">${rows}${fixed?'':pages}</div>`
}

export function gettingStartedScene(id,fixed,t){
  const scene={canvas,slides,paging}[id]
  return `<div class="gs-scene" aria-hidden="true">${scene(fixed,t)}</div>`
}
