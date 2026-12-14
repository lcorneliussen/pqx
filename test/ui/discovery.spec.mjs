import {test,expect} from '@playwright/test'
import {openOrder,advanceToResult} from './order.mjs'

async function revealed(page,key){
  await expect(page.locator('#order')).toHaveAttribute('data-lit',key)
  await expect(page.locator('#branch-'+key)).toHaveAttribute('data-lit','true')
  await expect(page.locator('#phase')).toHaveText(/^2 /)
  await expect(page.locator('#plus')).toHaveCSS('opacity',key==='quantity'?'1':'0')
}
async function untouched(page){
  await page.clock.runFor(2800)
  await expect(page.locator('#qty')).toHaveValue('8')
  await expect(page.locator('.quantity')).toHaveAttribute('data-editing','false')
  await expect(page.locator('.entry')).toHaveText('No command yet.')
}

test('Tab reveals the same actions as hovering over the row and the price',async({page})=>{
  await openOrder(page,'index.html?qty=8')
  const box=await page.locator('#order').boundingBox()
  await page.locator('.phase-button').last().focus()
  await page.keyboard.press('Tab')
  await expect(page.locator('#qty')).toBeFocused()
  await revealed(page,'quantity')
  await expect(page.locator('#qty')).toHaveAccessibleDescription(/You can undo this change/)
  await page.keyboard.press('Tab')
  await expect(page.locator('#send')).toBeFocused()
  await revealed(page,'send')
  await page.keyboard.press('Tab')
  await page.locator('#prints').hover()
  await revealed(page,'quantity')
  await expect(page.locator('#undo-hint')).toHaveText('You can undo this change.')
  await page.locator('#total').hover()
  await revealed(page,'send')
  await expect(page.locator('#undo-hint')).toBeEmpty()
  await untouched(page)
  expect(await page.locator('#order').boundingBox()).toEqual(box)
})

test.describe('touch discovery',()=>{
  test.use({hasTouch:true,isMobile:true,viewport:{width:390,height:844}})

  test('the row explains Undo before the first change and the saved quantity can be restored',async({page})=>{
    await page.setViewportSize({width:320,height:900})
    await openOrder(page,'de.html?qty=8')
    const layout=()=>page.locator('#order,#product strong,#qty,#send').evaluateAll(nodes=>
      nodes.map(node=>node.getBoundingClientRect().toJSON()))
    const initial=await layout()
    await page.locator('#prints').tap()
    await revealed(page,'quantity')
    const hint=page.locator('#undo-hint')
    await expect(hint).toBeInViewport({ratio:1})
    await expect(hint).toContainText('rückgängig')
    await expect(page.locator('#caption')).toContainText('automatisch')
    await expect(page.locator('#undo')).toHaveCount(0)
    expect(await layout()).toEqual(initial)
    await page.locator('#plus').tap()
    await page.clock.runFor(760)
    await advanceToResult(page)
    await expect(page.locator('#qty')).toHaveValue('9')
    await page.locator('#undo').tap()
    await advanceToResult(page)
    await expect(page.locator('#qty')).toHaveValue('8')
    await expect(page.locator('#total')).toHaveText('400 €')
  })

  test('the first tap reveals controls without opening the keyboard, the second edits',async({page})=>{
    await openOrder(page,'index.html?qty=8')
    const qty=page.locator('#qty')
    const box=await qty.boundingBox()
    await qty.tap()
    await revealed(page,'quantity')
    await expect(qty).not.toBeFocused()
    await untouched(page)
    await qty.tap()
    await expect(qty).toBeFocused()
    await expect(page.locator('.quantity')).toHaveAttribute('data-editing','true')
    await expect(page.locator('#plus')).toHaveCSS('opacity','0')
    expect(await qty.boundingBox()).toEqual(box)
    await qty.fill('10')
    await qty.press('Enter')
    await expect(page.locator('#saving')).toBeVisible()
    await advanceToResult(page)
    await expect(page.locator('#journal')).toContainText('#1 QuantityChanged · 8 → 10')
  })

  test('the caption follows the new total even while saving',async({page})=>{
    await openOrder(page,'index.html?qty=10')
    await page.locator('#prints').tap()
    await page.locator('#plus').tap()
    await expect(page.locator('#caption')).toContainText('“Request approval”')
    await expect(page.locator('#send')).toHaveText('Request approval')
    await page.locator('#minus').tap()
    await expect(page.locator('#caption')).toContainText('“Send to print”')
    await expect(page.locator('#send')).toHaveText('Send to print')
    await page.clock.runFor(2500)
    await expect(page.locator('.entry')).toHaveText('No command yet.')
  })

  test('tapping the total shows the print action, only the button sends it',async({page})=>{
    await openOrder(page,'index.html?qty=8')
    await page.locator('#product strong').tap()
    await revealed(page,'quantity')
    const position=await page.locator('#branch-quantity').boundingBox()
    await page.locator('#total').tap()
    await revealed(page,'send')
    expect(await page.locator('#branch-quantity').boundingBox()).toEqual(position)
    await expect(page.locator('#branch-send')).toHaveAccessibleName('Show Send to print')
    await page.locator('#rule').tap()
    await untouched(page)
    await page.locator('#send').tap()
    await advanceToResult(page)
    await expect(page.locator('#journal')).toContainText('#1 PrintJobQueued')
    await page.locator('#total').tap()
    await expect(page.locator('#branch-send')).toHaveAccessibleName('Show Cancel print job')
    await page.clock.runFor(3500)
    await expect(page.locator('#journal')).toContainText('1 event')
    await expect(page.locator('#journal')).toContainText('#1 PrintJobQueued')
  })

  // Drive the browser's real pinch recognizer. A resize alone is not a pinch.
  for(const [target,key] of [['product','quantity'],['sum','send'],['principles',null],['before-canvas',null]]){
    test('zooming in on '+target+' respects the pinch location and native zoom',async({page})=>{
      await openOrder(page,'index.html?qty=8')
      const comparison=target==='before-canvas'
      const area=page.locator(comparison?'[data-example=canvas] .before-scene':'#'+target)
      await area.evaluate(n=>n.scrollIntoView({block:'center'}))
      const box=await area.boundingBox()
      const y=key||comparison?Math.round(box.y+box.height/2):250
      const input=await page.context().newCDPSession(page)
      const spread=(type,distance)=>input.send('Input.dispatchTouchEvent',{
        type,touchPoints:distance?[{x:195-distance,y,id:0},{x:195+distance,y,id:1}]:[]
      })
      await spread('touchStart',64)
      for(let d=70;d<=100;d+=6)await spread('touchMove',d)
      await spread('touchEnd')
      await expect.poll(()=>page.evaluate(()=>visualViewport.scale)).toBeGreaterThan(1.03)
      if(comparison)await expect(page.locator('[data-example=canvas] .wipe')).toHaveValue('0')
      if(key)await revealed(page,key)
      else await expect(page.locator('.choices button')).toHaveCount(0)
      await untouched(page)
      await expect(page.locator('#qty')).not.toBeFocused()
    })
  }

  test('scrolling up from + leaves the quantity alone',async({page})=>{
    await openOrder(page,'index.html?qty=8')
    await page.locator('#prints').tap()
    const {x,y}=await page.locator('#plus').boundingBox()
    const input=await page.context().newCDPSession(page)
    const finger=(type,dy)=>input.send('Input.dispatchTouchEvent',{
      type,touchPoints:type==='touchEnd'?[]:[{x:x+18,y:y+18-dy}]
    })
    await finger('touchStart',0)
    for(let i=1;i<=9;i++)await finger('touchMove',20*i)
    await finger('touchEnd')
    await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(50)
    await untouched(page)
  })
})

test.describe('demonstration',()=>{
  test.use({reducedMotion:'no-preference'})
  test('the mouse stays in the order and gives way to the reader',async({page})=>{
    await openOrder(page,'index.html')
    await page.clock.fastForward(2000)
    await expect(page.locator('#stage #cursor[data-gesture=mouse] path')).toBeVisible()
    await expect(page.locator('#cursor circle')).toHaveCount(0)
    await page.locator('#total').hover()
    await expect(page.locator('#cursor')).toHaveCount(0)
    await expect(page.locator('#branch-send')).toHaveAttribute('data-lit','true')
    await untouched(page)
  })
  test.describe('on a phone',()=>{
    test.use({hasTouch:true,isMobile:true,viewport:{width:390,height:844}})
    test('a tap on the total interrupts playback without sending anything',async({page})=>{
      await openOrder(page,'index.html')
      await page.clock.fastForward(2000)
      await expect(page.locator('#cursor[data-gesture=tap]')).toBeVisible()
      await page.locator('#total').tap()
      await expect(page.locator('#cursor')).toHaveCount(0)
      await revealed(page,'send')
      await page.clock.fastForward(15000)
      await untouched(page)
      await page.locator('#prints').tap()
      await revealed(page,'quantity')
      await page.locator('#plus').tap()
      await page.clock.runFor(760)
      await advanceToResult(page)
      await expect(page.locator('#journal')).toContainText('#1 QuantityChanged · 8 → 9')
    })
  })
})

for(const touch of [false,true]){
  test.describe('comparison gestures with '+(touch?'touch':'a mouse'),()=>{
    test.use({hasTouch:touch,isMobile:touch,viewport:touch?{width:360,height:800}:{width:1280,height:840}})
    test('the examples match the available input',async({page})=>{
      await openOrder(page,'index.html#before-reach')
      await expect(page.locator('#principles .advice:visible')).toHaveCount(21)
      for(const id of ['reach','quiet','actions','edit','theme']){
        const cue=page.locator('[data-example='+id+'] .after-scene .ex-pointer')
        await expect(cue.locator('g')).toHaveCSS('display',touch?'block':'none')
        await expect(cue.locator('path')).toHaveCSS('display',touch?'none':'inline')
      }
    })
  })
}
