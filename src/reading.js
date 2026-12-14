// The order owns the live controls. The pinned links only navigate the guide.
export function trackReading(readingAnchor){
  const demo=document.querySelector('#cycle')
  if(!demo)return
  const nav=document.querySelector('.catalog-index')
  const label=nav.querySelector('.topic-links span')
  const stages=[...nav.querySelectorAll('[data-stage]')]
  const links=[...nav.querySelectorAll('a')]
  const guide=document.querySelector('.guide-cycle')
  const steps=[...guide.querySelectorAll('article')]
  const narrow=matchMedia('(max-width:720px)')
  function update(){
    const pinned=demo.getBoundingClientRect().top<=8 && (window.visualViewport?.scale??1)<=1
    const here=pinned?readingAnchor():null
    const section=here?.closest('section')
    if(!pinned||section?.classList.contains('notes')){
      nav.removeAttribute('data-pinned')
      return
    }
    let active
    if(!here){
      const buttons=[...demo.querySelectorAll('.phase-button')]
      active=stages[buttons.findIndex(b=>b.hasAttribute('aria-current'))]
    }else if(section===guide){
      active=stages[Math.max(0,steps.indexOf(here))]
    }else{
      active=section?links.find(link=>link.hash==='#'+section.id):stages[0]
    }
    const mode=here?'reading':'demo'
    if(nav.dataset.pinned!==mode)nav.dataset.pinned=mode
    for(const link of links){
      if(link===active){
        if(!link.hasAttribute('aria-current'))link.setAttribute('aria-current','location')
      }else if(link.hasAttribute('aria-current'))link.removeAttribute('aria-current')
    }
    const stage=active?.querySelector('b')?.textContent
    const heading=here?.matches('article')?here.querySelector('h3'):null
    const pastHeading=heading&&heading.getBoundingClientRect().top<nav.offsetHeight
    const text=narrow.matches?stage:pastHeading?heading.textContent:''
    if(label.textContent!==(text||''))label.textContent=text||''
  }
  window.addEventListener('scroll',update,{passive:true})
  window.addEventListener('resize',update)
  window.visualViewport?.addEventListener('resize',update)
  new MutationObserver(update).observe(demo,{subtree:true,attributes:true,attributeFilter:['aria-current']})
  update()
}
