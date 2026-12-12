import {test, expect} from '@playwright/test'
import {openOrder} from './order.mjs'

for(const [file, language, draft] of [['index.html','en','draft'], ['de.html','de','Entwurf']]){
  test(`the ${language} header has no divider and stays still as the theme changes`, async ({page})=>{
    await openOrder(page, file)
    const wordmark=page.locator('header b')
    await expect(wordmark).toHaveText('pqx')
    await expect(page.locator('header .draft')).toHaveText(draft)
    expect(await wordmark.evaluate(node=>getComputedStyle(node,'::after').content)).toBe('none')
    const theme=page.locator('#theme')
    for(const width of [1280,390,320]){
      await page.setViewportSize({width,height:820})
      const positions=()=>page.locator('header b,header .draft,header a,#theme').evaluateAll(nodes=>
        nodes.filter(node=>node.clientHeight).map(node=>{
          const {x,y,width,height}=node.getBoundingClientRect()
          return [x,y,width,height]
        }))
      const initial=await positions()
      const brand=await wordmark.boundingBox()
      const toggle=await theme.boundingBox()
      expect(Math.abs(brand.y+brand.height/2-toggle.y-toggle.height/2)).toBeLessThan(2)
      await page.locator('#language').hover()
      expect(await positions()).toEqual(initial)
      for (const mode of ['light','dark','auto']){
        await theme.click()
        await expect(theme.locator('.current')).toHaveAttribute('data-mode',mode)
        expect(await positions()).toEqual(initial)
      }
    }
  })
}

test('the catalog keeps the five groups and a link opens the requested principle', async ({page})=>{
  await openOrder(page, 'index.html#the-principle-of-least-movement')
  await expect(page.locator('#principles section h2')).toHaveText([
    'Get to the work','See what’s possible','Make a change','Follow the result','Work together'
  ])
  const least=page.locator('#the-principle-of-least-movement')
  await expect(least.locator('summary')).toBeInViewport()
  await expect(least.locator('.advice')).toBeVisible()
  await expect(page.locator('#principles details[open]')).toHaveCount(1)
  await least.locator('.try').click()
  await expect(page.locator('#order')).toBeInViewport()
  await page.locator('.return-link').click()
  await expect(least.locator('summary')).toBeInViewport()
  await expect(least.locator('.advice')).toBeVisible()
  await page.locator('#expand-all').click()
  await expect(page.locator('#principles details[open]')).toHaveCount(21)
  await expect(page.locator('#expand-all')).toHaveText('Collapse all')
  await page.locator('#expand-all').click()
  await expect(page.locator('#principles details[open]')).toHaveCount(0)
})

test('the German guide opens at the same text when I change languages', async ({page})=>{
  await openOrder(page, 'index.html#nobody-wants-paging')
  await expect(page.locator('#nobody-wants-paging summary')).toBeInViewport()
  await page.locator('#language').click()
  await expect(page.locator('#niemand-will-blttern summary')).toBeInViewport()
  await expect(page.locator('#niemand-will-blttern .advice')).toBeVisible()
})

test.describe('static guide',()=>{
  test.use({javaScriptEnabled:false})
  test('all principles, six stages and sources are readable without the demo', async ({page})=>{
    for(const file of ['index.html','de.html']){
      await page.goto(new URL('../../dist/'+file,import.meta.url).href)
      await expect(page.locator('#hero')).toBeHidden()
      await expect(page.locator('#principles summary')).toHaveCount(21)
      await expect(page.locator('.guide-cycle summary')).toHaveCount(6)
      await page.locator('#principles summary').first().click()
      await expect(page.locator('#principles .advice').first()).toBeVisible()
      await expect(page.locator('.try:visible')).toHaveCount(0)
      await expect(page.locator('.notes a[href^="https"]')).toHaveCount(2)
    }
  })
})
