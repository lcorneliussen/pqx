import {test,expect} from '@playwright/test'
import {openOrder} from './order.mjs'

const scene=(page,id)=>page.locator('[data-example='+id+']')
const preview=(page,id)=>openOrder(page,'index.html?qty=7#'+id)
const right=locator=>locator.evaluate(n=>n.getBoundingClientRect().right)
const x=locator=>locator.evaluate(n=>n.getBoundingClientRect().x)

// Aim at visible text or art. A transparent hit area covers the whole row.
async function pointAt(page,target){
  const {x,y,width,height}=await target.boundingBox()
  await page.mouse.move(x+width/2,y+height/2)
}

// Use real hit tests. A hidden control from the other picture once covered the number.
const hits=async control=>control.evaluate(node=>{
  const {left,top,width,height}=node.getBoundingClientRect()
  return node.contains(document.elementFromPoint(left+width/2,top+height/2))
})

for(const width of [1280,320]){
  test('the same gesture moves Orders only in the broken menu at '+width+'px',async({page})=>{
    await page.setViewportSize({width,height:820})
    await page.emulateMedia({reducedMotion:'no-preference'})
    await preview(page,'before-quiet')
    const block=scene(page,'quiet')
    const before=block.locator('.before-scene [data-find=orders] span')
    const after=block.locator('.after-scene [data-find=orders] span')
    await expect(block).toHaveAttribute('data-playing','1')
    const start=[await x(before),await x(after)]
    await page.clock.runFor(1220)
    await expect(block).toHaveAttribute('data-cue','orders')
    expect(start[0]-await x(before)).toBeGreaterThan(14)
    expect(await x(after)).toBe(start[1])
    await block.locator('.flip').click()
    await page.clock.runFor(1220)
    await expect(block).toHaveAttribute('data-cue','orders')
    expect(await x(after)).toBe(start[1])
    await block.locator('.replay').click()
    await expect(block).toHaveAttribute('data-cue','overview')
    await expect(block.locator('.after-scene .ex-pointer')).toHaveCSS('opacity','1')
    await block.locator('.after-scene [data-find=team]').hover()
    await expect(block).not.toHaveAttribute('data-playing',/.+/)
    await page.clock.runFor(5000)
    await expect(block).toHaveAttribute('data-cue','team')
    expect(await x(after)).toBe(start[1])
  })

  test('hiding the controls keeps the number in place and reveals the gap at '+width+'px',async({page})=>{
    await page.setViewportSize({width,height:820})
    await preview(page,'before-edit')
    const block=scene(page,'edit')
    for(const side of ['before','after']){
      const half=block.locator('.'+side+'-scene')
      if(side==='after')await block.locator('.flip').click()
      const qty=half.locator('.ex-quantity b')
      const total=half.locator('.ex-total')
      const plus=half.locator('.ex-plus'),minus=half.locator('.ex-minus')
      await pointAt(page,half.locator('.ex-name'))
      const start=await qty.boundingBox()
      await expect(plus).toBeVisible()
      expect(await hits(plus)).toBe(true)
      expect(await hits(minus)).toBe(true)
      if(side==='before'){
        expect((await plus.boundingBox()).x).toBeGreaterThan(await right(qty))
        expect((await minus.boundingBox()).x).toBeLessThan(start.x)
      }else{
        expect((await plus.boundingBox()).y).toBeLessThan(start.y)
        expect((await minus.boundingBox()).y).toBeGreaterThan(start.y+start.height)
      }
      await block.locator('h4').hover()
      await expect(plus).toBeHidden()
      await expect(minus).toBeHidden()
      expect(await qty.boundingBox()).toEqual(start)
      const gap=(await right(total))-(await right(qty))
      if(side==='before')expect(gap).toBeGreaterThan(30)
      else expect(gap).toBeCloseTo(0,0)
    }
  })
}

test('the first picture requires aiming at the number and the fix accepts the whole row',async({page})=>{
  await preview(page,'before-reach')
  const block=scene(page,'reach')
  await pointAt(page,block.locator('.before-scene .ex-print'))
  await expect(block.locator('.before-scene .ex-plus')).toBeHidden()
  await pointAt(page,block.locator('.before-scene .ex-quantity b'))
  await expect(block.locator('.before-scene .ex-plus')).toBeVisible()
  await block.locator('.flip').click()
  const art=block.locator('.after-scene .ex-print')
  await pointAt(page,art)
  await expect(block.locator('.after-scene .ex-plus')).toBeVisible()
  await block.locator('.after-scene .ex-plus').click()
  await expect(block.locator('.after-scene .ex-quantity b')).toHaveText('9')
  await expect(block.locator('.after-scene .ex-total')).toHaveText('€450')
  await expect(page.locator('#qty')).toHaveValue('7')
})

for(const touch of [false,true]){
  test.describe(touch?'tap the example':'point at the example',()=>{
    test.use({hasTouch:touch,isMobile:touch,viewport:{width:touch?360:1280,height:840}})
    test('discover quantity and print independently, with no command on discovery',async({page})=>{
      await preview(page,'before-actions')
      const block=scene(page,'actions')
      await expect(block.locator('.before-scene .ex-field')).toHaveCount(4)
      await expect(block.locator('.after-scene .ex-field')).toHaveCount(0)
      await block.locator('.flip').click()
      const card=block.locator('.after-scene')
      const visit=async locator=>touch?locator.tap():locator.hover()
      const click=async locator=>touch?locator.tap():locator.click()
      const price=card.locator('.ex-total')
      const plus=card.locator('.ex-plus')
      const send=card.locator('.ex-send')
      const cost=await price.boundingBox()
      await visit(card.locator('[data-find=row]'))
      await expect(plus).toBeVisible()
      await expect(send).toBeHidden()
      await visit(card.locator('[data-find=total]'))
      await expect(plus).toBeHidden()
      await expect(send).toBeVisible()
      await expect(card.locator('.ex-top b')).toHaveText('Draft')
      await expect(card.locator('.ex-quantity b')).toHaveText('8')
      expect(await price.boundingBox()).toEqual(cost)
      await click(send)
      await expect(send).toHaveText('Cancel print job')
      await click(send)
      await expect(send).toHaveText('Send to print')
      await expect(block.locator('.wipe')).toHaveValue('100')
      await expect(page.locator('#qty')).toHaveValue('7')
    })
  })
}

test('Tab reveals the available actions and leaving the example keeps the main order intact',async({page})=>{
  await preview(page,'after-actions')
  const block=scene(page,'actions')
  await block.locator('.flip').focus()
  await page.keyboard.press('Tab')
  await expect(block.locator('[data-find=row]')).toBeFocused()
  await expect(block.locator('.ex-plus')).toBeVisible()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(block.locator('.ex-quantity b')).toHaveText('9')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await expect(block.locator('.ex-send')).toBeVisible()
  await expect(block.locator('.ex-plus')).toBeHidden()
  await page.keyboard.press('Tab')
  await expect(block.locator('.ex-send')).toBeFocused()
  await expect(page.locator('#qty')).toHaveValue('7')
})

test('the local order offers the correct action above the approval limit',async({page})=>{
  await preview(page,'after-actions')
  const block=scene(page,'actions')
  for(let n=0;n<3;n++)await block.locator('.ex-plus').click()
  await expect(block.locator('.ex-total')).toHaveText('€550')
  await block.locator('[data-find=total]').hover()
  const send=block.locator('.ex-send')
  await expect(send).toHaveText('Request approval')
  // Reproduce the late focusout WebKit delivers when + becomes hidden.
  await block.locator('.ex-plus').dispatchEvent('focusout')
  await expect(send).toBeVisible()
  await send.click()
  await expect(block.locator('.ex-top b')).toHaveText('Awaiting approval')
  await expect(send).toHaveText('Withdraw request')
  await send.click()
  await expect(block.locator('.ex-top b')).toHaveText('Draft')
  await expect(page.locator('#qty')).toHaveValue('7')
})
