import {test, expect} from '@playwright/test'
import {openOrder,advanceToResult} from './order.mjs'

test('reading the principles never replaces the live order or touches an unfinished edit',async({page})=>{
  await openOrder(page,'index.html?qty=9')
  const qty=page.locator('#qty')
  await qty.click()
  await qty.fill('12')
  await page.evaluate(()=>document.querySelector('#principles').scrollIntoView())
  await expect(page.locator('#order')).not.toBeInViewport()
  await expect(page.locator('#principles')).toBeInViewport()
  await page.evaluate(()=>window.scrollTo(0,0))
  await expect(page.locator('header .brand')).toBeInViewport()
  await expect(qty).toBeFocused()
  await expect(qty).toHaveValue('12')
  await expect(page.locator('.quantity')).toHaveAttribute('data-editing','true')
  await qty.press('Enter')
  await advanceToResult(page)
  await expect(page.locator('#saved')).toBeVisible()
  await expect(page.locator('#undo')).toHaveText('↶ Undo')
  await expect(page.locator('#journal')).toContainText('9 → 12')
})

test('the comparison link opens the relevant principle without moving the demo',async({page})=>{
  await openOrder(page,'index.html?qty=7#before-undo')
  await expect(page.locator('#before-undo')).toBeInViewport()
  await expect(page.locator('#qty')).toHaveValue('7')
  await expect(page.locator('#order')).not.toBeInViewport()
  await expect(page.locator('#example')).toHaveCSS('position','static')
})

test.describe('touch',()=>{
  test.use({hasTouch:true,isMobile:true,viewport:{width:390,height:844}})
  test('tapping the artwork reveals the quantity controls without editing',async({page})=>{
    await openOrder(page)
    await page.locator('#prints').tap()
    await expect(page.locator('#plus')).toHaveCSS('opacity','1')
    await page.locator('#total').tap()
    await expect(page.locator('#plus')).toHaveCSS('opacity','0')
    await page.locator('#product strong').tap()
    await page.locator('#plus').tap()
    await expect(page.locator('#qty')).toHaveValue('10')
    await expect(page.locator('.quantity')).toHaveAttribute('data-editing','false')
  })
})
