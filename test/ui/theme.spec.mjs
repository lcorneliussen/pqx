import {test, expect} from '@playwright/test'
import {fileURLToPath} from 'node:url'

// Exercise real browser storage on a single origin. Serve the built assets
// from disk so the tests need no network access and no local server.
const site='https://pqx.test/'
test.beforeEach(async({context})=>{
  await context.route(site+'**',route=>{
    const file=new URL(route.request().url()).pathname.slice(1)||'index.html'
    return route.fulfill({path:fileURLToPath(new URL('../../dist/'+file,import.meta.url))})
  })
})
async function check(page, choice, tone){
  await expect(page.locator('#theme .current')).toHaveAttribute('data-mode',choice)
  await expect(page.locator('html')).toHaveAttribute('data-tone',tone)
  await expect(page.locator('#theme span:visible')).toHaveCount(1)
}

test('remember each choice on reload, language switch and a new tab',async({page,context})=>{
  await page.emulateMedia({colorScheme:'dark'})
  await page.goto(site)
  await check(page,'auto','dark')
  for(const mode of ['light','dark','auto']){
    const tone=mode==='auto'?'dark':mode
    await page.locator('#theme').click()
    await check(page,mode,tone)
    await page.reload()
    await check(page,mode,tone)
    await page.locator('#language').click()
    await check(page,mode,tone)
    const tab=await context.newPage()
    await tab.emulateMedia({colorScheme:'dark'})
    await tab.goto(site)
    await check(tab,mode,tone)
    await tab.close()
  }
  await page.emulateMedia({colorScheme:'light'})
  await check(page,'auto','light')
  await page.emulateMedia({colorScheme:'dark'})
  await check(page,'auto','dark')
})

test('open tabs agree on the choice, and only Auto follows the system',async({page,context})=>{
  const tab=await context.newPage()
  await page.goto(site)
  await tab.goto(site+'de.html')
  await page.locator('#theme').click()
  await tab.emulateMedia({colorScheme:'dark'})
  await check(tab,'light','light')
  await tab.locator('#theme').click()
  await check(page,'dark','dark')
  await tab.locator('#theme').click()
  await check(page,'auto','light')
  await check(tab,'auto','dark')
})

test('an unavailable preference store never blocks changing the appearance',async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Unavailable','SecurityError')}}))
  await page.goto(site)
  await check(page,'auto','light')
  await page.locator('#theme').click()
  await page.locator('#theme').click()
  await check(page,'dark','dark')
  await expect(page.locator('#order')).toBeVisible()
})
