import {test, expect} from '@playwright/test'
import {fileURLToPath} from 'node:url'

test.describe('switch languages in the same browser tab',()=>{
  const site='https://pqx.test/'
  test.beforeEach(async({context})=>{
    await context.route(site+'**',route=>{
      const file=new URL(route.request().url()).pathname.slice(1)||'index.html'
      return route.fulfill({path:fileURLToPath(new URL('../../dist/'+file,import.meta.url))})
    })
  })

  test('preserve the request, event history and decisions without exposing order data in the URL',async({page,context})=>{
    await page.goto(site+'?qty=11')
    await page.locator('#send').click()
    await expect(page.locator('.status')).toHaveText('Awaiting approval')
    await page.locator('#language').click()
    await expect(page).toHaveURL(site+'de.html')
    await expect(page.locator('.status')).toHaveText('Wartet auf Freigabe')
    await expect(page.locator('.fixed-count')).toHaveText('11')
    await expect(page.locator('.entry')).toHaveText(/#1 ApprovalRequested.*11/)
    await expect(page.locator('#send')).toHaveText('Zurückziehen')
    const tab=await context.newPage()
    await tab.goto(site+'de.html')
    await expect(tab.locator('#qty')).toHaveValue('8')
    await tab.close()
    await page.locator('#approve').click()
    await expect(page.locator('.status')).toHaveText('Freigegeben')
    await page.locator('#language').click()
    await expect(page.locator('.status')).toHaveText('Approved')
    await expect(page.locator('#send')).toHaveText('Send to print')
    await expect(page.locator('.entry')).toHaveText(/#2 OrderApproved.*11.*Mira/)
    expect(await page.evaluate(()=>[sessionStorage.length,localStorage.length])).toEqual([0,0])
    await page.reload()
    await expect(page.locator('#qty')).toHaveValue('8')
  })

  test('finish a pending quantity change once and offer Undo in the other language',async({page})=>{
    await page.goto(site+'?qty=9')
    await page.locator('#product').hover()
    await page.locator('#plus').click()
    await expect(page.locator('#saving')).toBeVisible()
    await page.locator('#language').focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(site+'de.html')
    await expect(page.locator('.entry')).toHaveText(/#1 QuantityChanged.*9 → 10/)
    await expect(page.locator('#qty')).toHaveValue('10')
    await page.locator('#undo').click()
    await expect(page.locator('.entry')).toHaveText(/#2 QuantityChanged.*10 → 9/)
    await expect(page.locator('#qty')).toHaveValue('9')
  })

  test('return to the translated principle after trying a linked action',async({page})=>{
    await page.goto(site+'#the-principle-of-least-movement')
    await page.locator('#the-principle-of-least-movement .try').click()
    await expect(page.locator('.return-link')).toBeVisible()
    await page.locator('#language').click()
    await expect(page.locator('html')).toHaveAttribute('lang','de')
    await expect(page.locator('.return-link')).toHaveText(/So wenig Bewegung/)
    await page.locator('.return-link').click()
    await expect(page.locator('#so-wenig-bewegung-wie-mglich .advice')).toBeVisible()
    await expect(page.locator('#so-wenig-bewegung-wie-mglich summary')).toBeInViewport()
  })

  test('an unavailable session store does not block the language link',async({page})=>{
    await page.addInitScript(()=>Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Unavailable','SecurityError')}}))
    await page.goto(site+'#nobody-wants-paging')
    await page.locator('#language').click()
    await expect(page.locator('#niemand-will-blttern summary')).toBeInViewport()
    await expect(page.locator('#niemand-will-blttern .advice')).toBeVisible()
  })

  test.describe('touch',()=>{
    test.use({hasTouch:true,isMobile:true,viewport:{width:390,height:844},colorScheme:'dark'})
    test('a queued job stays queued when following a link and switching to German',async({page})=>{
      await page.goto(site+'?qty=10')
      await page.locator('#hero').evaluate(e=>e.scrollIntoView({block:'start'}))
      await page.locator('#send').tap()
      await expect(page.locator('.status')).toHaveText('In print queue')
      await page.evaluate(()=>location.hash='nobody-wants-paging')
      await expect(page.locator('#nobody-wants-paging .advice')).toBeVisible()
      await expect(page.locator('.status')).toHaveText('In print queue')
      await page.locator('#language').tap()
      await expect(page.locator('#niemand-will-blttern summary')).toBeInViewport()
      await expect(page.locator('.status')).toHaveText('Druck vorgemerkt')
      await expect(page.locator('.fixed-count')).toHaveText('10')
      await expect(page.locator('.entry')).toHaveText(/#1 PrintJobQueued.*10/)
      await page.locator('#hero').evaluate(e=>e.scrollIntoView({block:'start'}))
      await page.locator('#send').tap()
      await expect(page.locator('.entry')).toHaveText(/#2 PrintJobCancelled.*10/)
      await expect(page.locator('#qty')).toHaveValue('10')
    })
  })
})
