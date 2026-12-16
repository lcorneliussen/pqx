import {test, expect} from '@playwright/test'
import {openOrder} from './order.mjs'

for(const [file, language] of [['index.html','en'], ['de.html','de']]){
  test(`the ${language} cycle explains discovery independently of the order`, async ({page})=>{
    await openOrder(page,file)
    const intro=page.locator('#lead p')
    await expect(intro).toHaveText(await page.locator('.guide-cycle > p').textContent())
    await expect(intro).toContainText(language==='en'?'curiosity':'Neugier')
    await expect(intro).not.toContainText(/€|print|Druck/)
    const action=page.locator(language==='en'?'#action':'#handlung')
    await expect(action.locator('p').first()).toContainText(language==='en'?'She hasn’t received a request yet':'Eine Anfrage hat sie noch nicht bekommen')
  })

  test(`the ${language} header has no divider and stays still as the theme changes`, async ({page})=>{
    await openOrder(page, file)
    const wordmark=page.locator('header b')
    await expect(wordmark).toHaveText('pqx')
    await expect(page.locator('header .draft,header > span')).toHaveCount(0)
    const invitation=page.locator('header a.grow')
    await expect(invitation).toHaveAttribute('href','https://github.com/lcorneliussen/pqx/issues')
    expect(await wordmark.evaluate(node=>getComputedStyle(node,'::after').content)).toBe('none')
    const theme=page.locator('#theme')
    for(const width of [1280,390,320]){
      await page.setViewportSize({width,height:820})
      await expect(invitation).toBeVisible()
      const positions=()=>page.locator('header b,header a,#theme').evaluateAll(nodes=>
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

test('the original Transition bookmark opens the last stage',async({page})=>{
  await openOrder(page,'index.html#representation-2')
  await expect(page.locator('#phase')).toHaveText('6 / 6 · Transition')
})

for(const file of ['index.html','de.html']){
  test(file+' opens each written stage link at the corresponding step of the order',async({page})=>{
    await page.goto(new URL('../../dist/'+file,import.meta.url).href)
    await expect(page.locator('#order')).toBeVisible()
    const guide=page.locator('.guide-cycle')
    await expect(guide).toBeHidden()
    const headings=guide.locator('article > h3 a')
    await expect(headings).toHaveCount(6)
    for(const [index,link] of (await headings.all()).entries()){
      const hash=await link.getAttribute('href')
      const title=await link.textContent()
      await page.goto(new URL('../../dist/'+file+hash,import.meta.url).href)
      await expect(page.locator('#phase')).toHaveText((index+1)+' / 6 · '+title)
    }
  })
}

for(const mode of ['print','no JavaScript']){
  test.describe(mode,()=>{
    test.use({javaScriptEnabled:mode==='print'})
    test('the sentence and six written stages stand in for the demo',async({page})=>{
      if(mode==='print')await page.emulateMedia({media:'print'})
      for(const file of ['index.html','de.html']){
        await page.goto(new URL('../../dist/'+file,import.meta.url).href)
        await expect(page.locator('#hero')).toBeHidden()
        const guide=page.locator('.guide-cycle')
        await expect(page.locator('.guide-cycle > p')).toBeVisible()
        await expect(guide.locator('article:visible')).toHaveCount(6)
        const headings=guide.locator('article > h3 a:visible')
        await expect(headings).toHaveCount(6)
        expect(await headings.evaluateAll(links=>links.every(a=>a.hash==='#'+a.closest('article').id))).toBe(true)
      }
    })
  })
}

test('Representation stays readable and links to the same principle in German',async({page})=>{
  await openOrder(page,'index.html#dance-the-proximity-dance')
  for(const file of ['index.html','de.html']){
    const group=page.locator('.principles')
    await expect(group.locator('dt')).toHaveCount(4)
    await expect(group.locator('dd')).toHaveCount(4)
    for(const width of [1280,320]){
      await page.setViewportSize({width,height:800})
      expect(await group.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true)
    }
    await expect(group.locator('dl>div:last-child')).toHaveAttribute('id',new URL(page.url()).hash.slice(1))
    if(file==='index.html')await page.locator('#language').click()
  }
  await expect(page).toHaveURL(/de\.html#spiel-mit-naehe-und-distanz$/)
})
