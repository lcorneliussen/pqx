import {test, expect} from '@playwright/test'
import {openOrder} from './order.mjs'

for(const [file, language, draft] of [['index.html','en','draft'], ['de.html','de','Entwurf']]){
  test(`the ${language} cycle explains discovery and safe action independently of the order`, async ({page})=>{
    await openOrder(page,file)
    const intro=page.locator('#lead p')
    await expect(intro).toHaveText(await page.locator('.guide-cycle > p').innerText())
    await expect(intro).toContainText(language==='en'?'curiosity':'Neugier')
    await expect(intro).not.toContainText(/€|print|Druck/)
    const action=page.locator(language==='en'?'#action':'#handlung')
    await expect(action.locator('p').first()).toContainText(language==='en'?'undo':'rückgängig')
  })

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
  await expect(least.locator('h3')).toBeInViewport()
  await expect(least.locator('.advice')).toBeVisible()
  await expect(page.locator('#principles .advice:visible')).toHaveCount(21)
  await least.locator('.try').click()
  await expect(page.locator('#order')).toBeInViewport()
  await page.locator('.return-link').click()
  await expect(least.locator('h3')).toBeInViewport()
  await expect(least.locator('.advice')).toBeVisible()
  await expect(page.locator('#principles .advice:visible')).toHaveCount(21)
})

for(const file of ['index.html','de.html']){
  test(file+' keeps every principle and stage readable, with a direct link on every heading',async({page})=>{
    await openOrder(page,file+'#principles')
    await expect(page.locator('details,summary,#expand-all')).toHaveCount(0)
    await expect(page.locator('#principles').getByRole('slider')).toHaveCount(21)
    await expect(page.locator('.guide-cycle .advice:visible')).toHaveCount(6)
    const headings=page.locator('article > h3 a')
    await expect(headings).toHaveCount(29)
    expect(await headings.evaluateAll(links=>links.every(a=>a.hash==='#'+a.closest('article').id))).toBe(true)
    const first=headings.first()
    const hash=await first.getAttribute('href')
    await first.focus()
    await first.press('Enter')
    await expect(page).toHaveURL(url=>url.hash===hash)
    await expect(first).toBeInViewport()
    await expect(page.locator('#principles .advice:visible')).toHaveCount(21)
  })
}

for(const [file,old,anchor,translated] of [
  ['index.html','multiple-languages-and-light-and-dark-modes-by-day-two','languages-and-themes','sprachen-und-farbschemata'],
  ['de.html','mehrere-sprachen-und-hell-und-dunkelmodus-ab-tag-zwei','sprachen-und-farbschemata','languages-and-themes']
]){
  test(file+' keeps old bookmarks and switches to a readable translated link',async({page})=>{
    await page.setViewportSize({width:390,height:844})
    await openOrder(page,file+'#'+old)
    const title=page.locator('#'+anchor+' h3 a')
    await expect(title).toBeInViewport()
    await expect(title).toHaveAttribute('href','#'+anchor)
    await title.click()
    await expect(page).toHaveURL(url=>url.hash==='#'+anchor)
    await page.locator('#language').click()
    await expect(page).toHaveURL(url=>!url.search&&url.hash==='#'+translated)
    await expect(page.locator('#'+translated+' h3 a')).toBeInViewport()
  })
}

test('the German guide opens at the same text when I change languages', async ({page})=>{
  await openOrder(page, 'index.html#nobody-wants-paging')
  await expect(page.locator('#nobody-wants-paging h3')).toBeInViewport()
  await page.locator('#language').click()
  await expect(page.locator('#niemand-will-blaettern h3')).toBeInViewport()
  await expect(page.locator('#niemand-will-blaettern .advice')).toBeVisible()
})

test.describe('static guide',()=>{
  test.use({javaScriptEnabled:false})
  test('all principles, six stages and sources are readable without the demo', async ({page})=>{
    for(const file of ['index.html','de.html']){
      await page.goto(new URL('../../dist/'+file,import.meta.url).href)
      await expect(page.locator('#hero')).toBeHidden()
      await expect(page.locator('details,summary,#expand-all')).toHaveCount(0)
      await expect(page.locator('#principles h3 a')).toHaveCount(21)
      await expect(page.locator('#principles h4 a')).toHaveCount(21)
      await expect(page.locator('[data-example=edit] h4 a')).toHaveAttribute('href','#before-edit')
      const title=page.locator('article:has([data-example=edit]) h3 a')
      await title.click()
      await expect(title).toBeInViewport()
      await page.locator('[data-example=edit] h4 a').click()
      await expect(page.locator('[data-example=edit] .before-scene')).toBeInViewport({ratio:1})
      await expect(page.locator('#before-edit')).toBeInViewport()
      await expect(page.locator('.guide-cycle h3')).toHaveCount(6)
      await expect(page.locator('#principles .advice:visible')).toHaveCount(21)
      await expect(page.locator('.guide-cycle .advice:visible')).toHaveCount(6)
      await expect(page.locator('.try:visible')).toHaveCount(0)
      await expect(page.locator('.notes a[href^="https"]')).toHaveCount(2)
    }
  })
})
