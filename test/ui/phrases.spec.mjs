import {test, expect} from '@playwright/test'
import {openOrder} from './order.mjs'

// A wrapped phrase's bounding box can include part of the neighbouring text.
async function pointAt(page,phrase,touch=false){
  const [x,y]=await phrase.evaluate(el=>{
    const r=[...el.getClientRects()].sort((a,b)=>b.width-a.width)[0]
    return [r.x+r.width/2,r.y+r.height/2]
  })
  if(touch)await page.touchscreen.tap(x,y)
  else await page.mouse.move(x,y)
}

for(const file of ['index.html','de.html']){
  test(file+' pairs the text and all six stages in both directions without moving the order',async({page})=>{
    await openOrder(page,file+'?qty=8')
    const words=page.locator('#lead [data-paired]')
    const buttons=page.locator('#cycle .phase-button')
    const layout=()=>page.locator('#lead p,#cycle,#order').evaluateAll(nodes=>nodes.map(el=>el.getBoundingClientRect().toJSON()))
    const initial=await layout()
    const stages=[1,2,3,4,5,6,1,2]
    await expect(words).toHaveCount(stages.length)
    await expect(words.nth(4)).toContainText(file==='index.html'?'Each change':'Jede Änderung')
    await expect(words.nth(5)).toContainText(file==='index.html'?'follow':'mitverfolgen')
    await expect(words.nth(6)).toContainText(file==='index.html'?'result':'Ergebnis')
    await expect(words.nth(7)).toContainText(file==='index.html'?'next':'Nächstes')
    for(const [index,step] of stages.entries()){
      const phrase=words.nth(index)
      const button=buttons.nth(step-1)
      await pointAt(page,phrase)
      await expect(button).toHaveAttribute('data-paired','true')
      await expect(page.locator('#cycle [data-paired=true]')).toHaveCount(1)
      await expect(page.locator('#lead [data-paired=true]')).toHaveCount(1)
      await expect(phrase).toHaveCSS('text-decoration-line','underline')
      const background=await button.evaluate(el=>getComputedStyle(el,'::before').backgroundColor)
      await expect(phrase).toHaveCSS('background-color',background)
      await page.locator('h1').hover()
      await expect(phrase).toHaveAttribute('data-paired','false')
      await button.hover()
      await expect(phrase).toHaveAttribute('data-paired','true')
      await expect(page.locator('#lead [data-paired=true]')).toHaveCount(stages.filter(s=>s===step).length)
      expect(await layout()).toEqual(initial)
    }
    await expect(page.locator('#qty')).toHaveValue('8')
    await expect(page.locator('#journal')).toContainText(file==='index.html'?'0 events':'0 Ereignisse')
  })
}

test('focus explains the stage, Enter still seeks it, and the original Transition bookmark works',async({page})=>{
  await openOrder(page,'index.html#representation-2')
  await expect(page.locator('#transition h3')).toBeInViewport()
  await page.evaluate(()=>scrollTo(0,0))
  const buttons=page.locator('#cycle .phase-button')
  await page.locator('#lead [data-paired]').first().hover()
  await buttons.nth(4).focus()
  await expect(buttons.nth(4)).toHaveAccessibleDescription('Each change')
  await expect(page.locator('#lead [data-paired=true]')).toHaveText('Each change')
  await page.keyboard.press('Tab')
  await expect(buttons.last()).toHaveAccessibleDescription('is easy to follow.')
  await expect(page.locator('#lead [data-paired=true]')).toHaveText('is easy to follow.')
  await expect(page.locator('#phase')).toHaveText(/^1 /)
  await page.keyboard.press('Enter')
  await expect(page.locator('#phase')).toHaveText('6 / 6 · Transition')
})

test.describe('automatic playback',()=>{
  test.use({reducedMotion:'no-preference'})
  test('reading a phrase neither seeks nor pauses the demo',async({page})=>{
    await openOrder(page,'index.html')
    await pointAt(page,page.locator('#lead').getByText('Each change',{exact:true}))
    await expect(page.locator('#cycle [data-paired=true]')).toHaveText('5 Event')
    await expect(page.locator('#phase')).toHaveText(/^1 /)
    await page.clock.fastForward(2000)
    await expect(page.locator('#phase')).toHaveText(/^2 /)
    await expect(page.locator('#cycle [data-paired=true]')).toHaveText('5 Event')
    await expect(page.locator('#journal')).toContainText('0 events')
  })
})

test.describe('touch',()=>{
  test.use({hasTouch:true,isMobile:true,viewport:{width:320,height:660},colorScheme:'dark'})
  test('tapping words reveals the hidden label and tapping a number lights up its words',async({page})=>{
    await openOrder(page,'de.html?qty=8')
    const words=page.locator('#lead [data-paired]')
    const back=page.locator('#flow .back')
    await pointAt(page,words.nth(5),true)
    await expect(back).toHaveAttribute('data-label','Übergang')
    await expect(page.locator('#phase')).toHaveText(/^1 /)
    await page.locator('#cycle .phase-button').nth(4).tap()
    await expect(back).toHaveAttribute('data-label','Ereignis')
    await expect(words.nth(4)).toHaveAttribute('data-paired','true')
    await page.locator('h1').tap()
    await expect(page.locator('#hero [data-paired=true]')).toHaveCount(0)
  })
})
