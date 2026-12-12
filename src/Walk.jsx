import {useLayoutEffect, useRef, useState} from 'react'
import {illustrate} from './examples.mjs'

const de=document.documentElement.lang==='de'
const t=(en,german)=>de?german:en
const cases=[...document.querySelectorAll('#principles [data-example]')].map(quote=>{
  const [title,...parts]=quote.querySelectorAll('p')
  const article=quote.closest('article')
  return {
    id:quote.dataset.example,
    title:title.textContent,
    principle:article.querySelector('h3').textContent,
    href:'#'+article.id,
    parts:parts.map(p=>{
      const copy=p.cloneNode(true)
      copy.querySelector('strong')?.remove()
      copy.querySelector('.try')?.remove()
      return copy.textContent.trim()
    })
  }
})
const stops=cases.flatMap((item,i)=>item.parts.map((copy,j)=>{
  const before=j===0
  return {...item,copy,number:i+1,before,hash:'#'+(before?'before-':'after-')+item.id,
    plan:illustrate(item.id,before)}
}))

const walk=document.getElementById('walk')
const track=document.getElementById('track')
const example=document.getElementById('example')
const entrance=.36
track.style.setProperty('--beats',stops.length+entrance)

// Sticky positioning does the pinning. Never intercept wheel, touch or page keys.
// Each link goes to the same point a reader can reach by scrolling.
export function useWalk(){
  const [position,setPosition]=useState(-1)
  const focusOnArrival=useRef(false)
  useLayoutEffect(()=>{
    if(!focusOnArrival.current)return
    focusOnArrival.current=false
    example.querySelector(position<0?'.first-example':'.continue')?.focus({preventScroll:true})
  },[position])
  useLayoutEffect(()=>{
    let beat=0, pin=0, compact=false, current=-1
    const indexOfHash=()=>stops.findIndex(stop=>stop.hash===location.hash)
    function show(i){
      if(current===i)return
      current=i
      setPosition(i)
    }
    function sync(){
      if(compact||!beat)return
      const bounds=walk.getBoundingClientRect()
      const i=Math.floor((pin-bounds.top)/beat-entrance)
      if(i<0||bounds.bottom<=0)show(-1)
      else show(Math.min(i,stops.length-1))
    }
    function measure(){
      const height=example.offsetHeight
      const available=window.innerHeight-height
      pin=Math.min(90,Math.max(8,Math.floor(available/2)))
      // At high zoom or in a short landscape viewport, let the whole order
      // scroll naturally. Continue and Back still work at every size.
      compact=available<10
      walk.dataset.compact=compact
      walk.style.setProperty('--pin',pin+'px')
      beat=track.offsetHeight/(stops.length+entrance)
    }
    function move(i){
      if(i<0){
        if(compact)show(-1)
        if(location.hash==='#walk')walk.scrollIntoView()
        return
      }
      show(i)
      const top=walk.getBoundingClientRect().top+window.scrollY
      window.scrollTo({top:compact?top:top-pin+(i+entrance+.12)*beat,behavior:'instant'})
    }
    const follow=()=>move(indexOfHash())
    function again(e){
      const link=e.target.closest('a')
      if(!link||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
      if(e.detail===0&&(link.hash==='#walk'||stops.some(stop=>stop.hash===link.hash)))focusOnArrival.current=true
      if(link.hash===location.hash&&indexOfHash()>=0){
        e.preventDefault()
        follow()
      }
    }
    function resize(){
      const i=current
      const wasCompact=compact
      measure()
      if(wasCompact!==compact&&i>=0&&walk.getBoundingClientRect().bottom>0)move(i)
      else sync()
    }
    measure()
    if(indexOfHash()>=0)follow()
    else sync()
    const observer=new ResizeObserver(resize)
    observer.observe(example)
    window.addEventListener('resize',resize)
    window.addEventListener('scroll',sync,{passive:true})
    window.addEventListener('hashchange',follow)
    document.addEventListener('click',again)
    return ()=>{
      observer.disconnect()
      window.removeEventListener('resize',resize)
      window.removeEventListener('scroll',sync)
      window.removeEventListener('hashchange',follow)
      document.removeEventListener('click',again)
    }
  },[])
  return stops[position]
}

export function WalkLinks(){
  return <div className="walk-links">
    <a className="first-example" href={stops[0].hash}>{t('What we got wrong','Was wir falsch gemacht haben')} ↓</a>
    <a href="#principles">{t('All principles','Alle Prinzipien')}</a>
  </div>
}

export function Lesson({lesson,replay}){
  const at=stops.indexOf(lesson)
  const next=stops[at+1]
  const back=stops[at-1]
  return <figcaption className="lesson">
    <div aria-live="polite" aria-atomic="true" className="lesson-text">
      <div className="lesson-kicker tag">
        <span>{lesson.number} / {cases.length}</span>
        <span>{lesson.before?t('Before','Vorher'):t('After','Nachher')}</span>
      </div>
      <h2>{lesson.before?lesson.title:
        <a href={lesson.href}>{lesson.principle.split(' (')[0]}</a>}</h2>
      <p key={at}>{lesson.copy}</p>
    </div>
    <div className="lesson-controls">
      <a className="previous" href={back?.hash??'#walk'} aria-label={t('Back','Zurück')}>←</a>
      <a className="continue" href={next?.hash??'#principles'}>{next?
        (lesson.before?t('Continue','Weiter'):t('Next principle','Nächstes Prinzip')):t('All principles','Alle Prinzipien')} ↓</a>
      <button className="replay" type="button" onClick={replay} aria-label={t('Replay this example','Beispiel wiederholen')} title={t('Replay this example','Beispiel wiederholen')}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 10a8 8 0 1 1 .6 5M4 4v6h6"/>
        </svg>
      </button>
    </div>
    <div className="walk-links">
      <a href={lesson.href}>{t('Read this principle','Prinzip lesen')}</a>
      <a href="#principles">{t('All principles','Alle Prinzipien')}</a>
    </div>
  </figcaption>
}
