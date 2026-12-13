import {test,expect} from '@playwright/test'
import {openOrder} from './order.mjs'

const scene=(page,id)=>page.locator('[data-example='+id+']')
const count=block=>block.locator('.ex-quantity b')
const total=block=>block.locator('.ex-total')
const check=block=>block.locator('.ex-check span')
const geometry=block=>block.evaluate(b=>[b,...b.querySelectorAll('.ex-plus,.ex-minus,.ex-total,.ex-quantity b,.ex-send')].map(n=>{
  const r=n.getBoundingClientRect()
  return [r.top,r.right,r.height]
}))

for(const touch of [false,true]){
 test.describe(touch?'tap to change the quantity':'click to change the quantity',()=>{
  test.use({hasTouch:touch,isMobile:touch,viewport:{width:touch?320:1280,height:840},reducedMotion:'no-preference'})
  const start=(page,id)=>openOrder(page,(touch?'de':'index')+'.html?qty=7#before-'+id)
  const price=n=>touch?n*50+' €':'€'+n*50

  test('two presses change both pictures and only the last save gets a check',async({page})=>{
    await start(page,'commit')
    const block=scene(page,'commit')
    await expect(block).toHaveAttribute('data-saving','ready')
    for(const side of ['before','after']){
      if(side==='after')await block.locator('.flip').click()
      await expect(count(block)).toHaveText(['8','8'])
      await expect(total(block)).toHaveText([price(8),price(8)])
      const initial=await geometry(block)
      await expect(check(block)).toBeHidden()
      await page.clock.runFor(990)
      await expect(count(block)).toHaveText(['9','9'])
      await expect(total(block)).toHaveText([price(9),price(9)])
      await expect(block).toHaveAttribute('data-saving','pending')
      await expect(check(block)).toHaveCSS('opacity','0')
      await page.clock.runFor(350)
      await expect(count(block)).toHaveText(['10','10'])
      await expect(total(block)).toHaveText([price(10),price(10)])
      await expect(block.locator('.'+side+'-scene .ex-send')).toBeDisabled()
      // Check the pointer at the end of its trip to +, with the two-digit value visible.
      const card=block.locator('.'+side+'-scene')
      await card.evaluate(scene=>{
        for(const effect of scene.getAnimations({subtree:true})){
          if(effect.transitionProperty==='transform')effect.finish()
        }
      })
      const pointer=await card.locator('.ex-pointer').boundingBox()
      expect(pointer.y+pointer.height).toBeLessThan((await count(card).boundingBox()).y)

      expect(await geometry(block)).toEqual(initial)
      await page.clock.runFor(1200)
      // The first acknowledgement would already have arrived.
      await expect(check(block)).toHaveCSS('opacity','0')
      await expect(block.locator('.ex-check i').first()).toHaveCSS('animation-name','wait-dot')
      await page.clock.runFor(240)
      await expect(block).toHaveAttribute('data-saving','saved')
      await expect(block.locator('.ex-check i').first()).toHaveCSS('opacity','0')
      await expect(check(block)).toHaveCSS('opacity','1')
      await expect(block.locator('.'+side+'-scene .ex-send')).toBeEnabled()
      expect(await geometry(block)).toEqual(initial)
      await expect(block.locator('.'+side+'-scene .ex-status')).toHaveText(touch?'Entwurf':'Draft')
    }
    await expect(page.locator('#qty')).toHaveValue('7')
  })

  test('compare a stale price to an immediate update during the same wait',async({page})=>{
    await start(page,'saving')
    const block=scene(page,'saving')
    await expect(block).toHaveAttribute('data-saving','ready')
    await expect(count(block)).toHaveText(['9','9'])
    await page.clock.runFor(1200)
    await expect(count(block)).toHaveText(['9','10'])
    await expect(total(block)).toHaveText([price(9),price(10)])
    await expect(block.locator('.ex-delta')).toHaveText('+1')
    await expect(check(block)).toHaveCSS('opacity','0')
    await page.clock.runFor(1250)
    await expect(count(block)).toHaveText(['10','10'])
    await expect(block.locator('.ex-delta')).toBeHidden()
    await expect(block).toHaveAttribute('data-saving','saved')
    await block.locator('.flip').click()
    await page.clock.runFor(1200)
    await expect(count(block)).toHaveText(['9','10'])
    await expect(total(block)).toHaveText([price(9),price(10)])
    await expect(check(block)).toHaveCSS('opacity','0')
    await page.clock.runFor(1250)
    await expect(block).toHaveAttribute('data-saving','saved')
    await expect(check(block)).toHaveCSS('opacity','1')
    await page.emulateMedia({reducedMotion:'reduce'})
    expect(await block.locator('.ex-check').evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0)
  })

  test('the reader can interrupt playback and an earlier reply cannot confirm a later edit',async({page})=>{
    await start(page,'commit')
    const block=scene(page,'commit')
    await expect(block).toHaveAttribute('data-saving','ready')
    await page.clock.runFor(1100)
    const minus=block.locator('.before-scene .ex-minus')
    if(touch)await minus.tap()
    else await minus.click()
    await expect(block).not.toHaveAttribute('data-playing',/.+/)
    await expect(count(block)).toHaveText(['8','8'])
    await expect(block).toHaveAttribute('data-saving','ready')
    await page.clock.runFor(800)
    if(touch)await minus.tap()
    else await minus.click()
    await page.clock.runFor(900)
    await expect(count(block)).toHaveText(['7','7'])
    await expect(block).toHaveAttribute('data-saving','pending')
    await page.clock.runFor(600)
    await expect(block).toHaveAttribute('data-saving','saved')
    await expect(count(block)).toHaveText(['7','7'])
    await expect(total(block)).toHaveText([price(7),price(7)])
  })
 })
}
