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

test('the catalog follows the cycle and a link opens the requested principle', async ({page})=>{
  await openOrder(page, 'index.html#the-principle-of-least-movement')
  await expect(page.locator('#principles section h2')).toHaveText([
    'Representation','Affordances','Action','Command','Event','Transition','Collaboration'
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

for(const [file,collaboration,foundations] of [['index.html','Collaboration','Foundations'],['de.html','Zusammenarbeit','Grundlagen']]){
  test(file+' lets readers jump to each stage and to collaboration without changing the order',async({page})=>{
    await page.setViewportSize({width:360,height:800})
    await openOrder(page,file+'?qty=7#principles')
    const nav=page.locator('.catalog-index')
    const links=nav.locator('a')
    const stages=await page.locator('#cycle .phase-button b').allTextContents()
    expect(stages).toHaveLength(6)
    await expect(links).toHaveText([...stages.map((s,i)=>(i+1)+' '+s),collaboration,foundations])
    await expect(page.locator('.catalog-index [data-stage]')).toHaveCount(6)
    await expect(page.locator('#principles h2[data-stage]')).toHaveCount(6)
    for(const link of await links.all()){
      const hash=await link.getAttribute('href')
      await link.click()
      await expect(page).toHaveURL(url=>url.hash===hash)
      const heading=page.locator(hash+' h2')
      await expect(heading).toBeInViewport()
      await expect(heading).toHaveText((await link.textContent()).replace(/^\d /,''))
      await expect(link).toHaveAttribute('aria-current','location')
      await expect(nav.locator('[aria-current]')).toHaveCount(1)
      const bar=await nav.boundingBox()
      expect((await heading.boundingBox()).y).toBeGreaterThanOrEqual(bar.y+bar.height)
      await expect(page.locator('#qty')).toHaveValue('7')
    }
    await page.locator('.foundations dd a').first().click()
    await expect(nav.locator('[data-stage="1"]')).toHaveAttribute('aria-current','location')
    await expect(page.locator('article:has([data-example=paging]) h3')).toBeInViewport()
  })
}

for(const width of [1280,820,390]){
  test('the cycle stays aligned and follows the reader both ways at '+width+'px',async({page})=>{
    await page.setViewportSize({width,height:800})
    await page.goto(new URL('../../dist/index.html?qty=7',import.meta.url).href)
    const nav=page.locator('.catalog-index')
    await expect(nav).toBeHidden()
    const buttons=page.locator('#cycle .phase-button')
    const positions=locator=>locator.evaluateAll(nodes=>nodes.map(el=>{
      const {x,width,height}=el.getBoundingClientRect()
      return [x,width,height]
    }))
    const original=await positions(buttons)
    await page.locator('#cycle').evaluate(el=>scrollBy(0,el.getBoundingClientRect().top-6))
    await expect(nav).toHaveAttribute('data-pinned','demo')
    const links=nav.locator('.stage-links a')
    const pinned=await positions(links)
    // Centering against the viewport can differ by a browser layout unit (1/64 px).
    expect(pinned).toEqual(original.map(([x,w,h])=>[expect.closeTo(x,1),w,h]))
    const groups=page.locator('.group,.foundations')
    for(const i of [0,1,2,3,4,5,6,7,5,3,1,0]){
      const group=groups.nth(i)
      const id=await group.getAttribute('id')
      await group.evaluate(el=>scrollBy(0,el.getBoundingClientRect().top-100))
      await expect(nav).toHaveAttribute('data-pinned','reading')
      await expect(nav.locator('[aria-current]')).toHaveAttribute('href','#'+id)
      expect((await nav.boundingBox()).y).toBe(0)
      expect(await positions(links)).toEqual(pinned)
      if(width<720&&i<6)await expect(nav.locator('.topic-links span')).toHaveText(await group.locator('h2').textContent())
    }
    await page.evaluate(()=>scrollTo(0,0))
    await expect(nav).toBeHidden()
    await expect(page.locator('#qty')).toHaveValue('7')
    expect(await positions(buttons)).toEqual(original)
  })
}

test('old group names reach the new group and translate to its current address',async({page})=>{
  for(const [old,current] of [
    ['finding-the-work','principles-representation'],['get-to-the-work','principles-representation'],
    ['see-whats-possible','principles-affordances'],['make-a-change','principles-action'],
    ['follow-the-result','principles-transition'],['work-together','collaboration']
  ]){
    await openOrder(page,'index.html#'+old)
    const group=page.locator('#'+current)
    await expect(group.locator('h2')).toBeInViewport()
    const translated=await group.getAttribute('data-translation')
    await page.locator('#language').click()
    await expect(page).toHaveURL(url=>url.hash==='#'+translated)
    await expect(page.locator('#'+translated+' h2')).toBeInViewport()
  }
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
  ['index.html','dont-start-a-funeral-with-logistics','skip-the-ceremony','direkt-zur-sache'],
  ['index.html','multiple-languages-and-light-and-dark-modes-by-day-two','languages-and-themes','sprachen-und-farbschemata'],
  ['de.html','mehrere-sprachen-und-hell-und-dunkelmodus-ab-tag-zwei','sprachen-und-farbschemata','languages-and-themes']
]){
  test(file+' keeps the bookmark for '+anchor+' and switches to a readable translated link',async({page})=>{
    await page.setViewportSize({width:390,height:844})
    await openOrder(page,file+'#'+old)
    const title=page.locator('#'+anchor+' h3 a')
    await expect(title).toBeInViewport()
    // WebKit can realign a fragment with the old bookmark after the page loads.
    await page.locator('#'+old).evaluate(alias=>alias.scrollIntoView())
    const bar=page.locator('.catalog-index')
    await expect(bar).toBeVisible()
    expect((await title.boundingBox()).y).toBeGreaterThanOrEqual((await bar.boundingBox()).height)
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
