import {test,expect} from '@playwright/test'
import {openOrder} from './order.mjs'

for(const [width,file] of [[1280,'index.html'],[320,'de.html']]){
  test('my preview matches the recipient and only I see the banner at '+width+'px',async({page})=>{
    await page.setViewportSize({width,height:820})
    await page.goto(new URL('../../dist/'+file+'#before-recipient',import.meta.url).href)
    const block=page.locator('[data-example=recipient]')
    const before=block.locator('.before-scene')
    await expect(before.locator('.co-keep')).toHaveCount(1)
    await block.locator('.flip').click()
    const views=block.locator('.after-scene .co-proof')
    await expect(views.first().locator('.co-preview')).toContainText(/shared link|Freigabelink/)
    await expect(views.last().locator('.co-preview')).toHaveCount(0)
    await expect(views.locator('.co-keep')).toHaveCount(0)
    for(const element of ['.co-print','.co-summary','span:last-child']){
      const pair=views.locator(element)
      await expect(pair).toHaveCount(2)
      const [a,b]=await pair.allTextContents()
      expect(a).toEqual(b)
      expect((await pair.first().boundingBox()).y).toBe((await pair.last().boundingBox()).y)
    }
    await expect(views.last()).toContainText(/View only|Nur lesen/)
  })
}

test('one user has a distinct membership and role in each organization',async({page})=>{
  await page.goto(new URL('../../dist/index.html#after-second',import.meta.url).href)
  const block=page.locator('[data-example=second]')
  await expect(block.locator('.before-scene .co-error')).toHaveText('Leave Atelier first')
  await expect(block.locator('.after-scene .co-title')).toHaveCount(1)
  await expect(block.locator('.after-scene .co-title')).toContainText('Mira')
  await expect(block.locator('.after-scene .co-role')).toHaveText(['Owner','Viewer'])
})

test('the same bookmark opens the renamed print by ID and updates its URL',async({page})=>{
  await page.goto(new URL('../../dist/index.html#before-links',import.meta.url).href)
  const block=page.locator('[data-example=links]')
  await expect(block.locator('.co-rename s')).toHaveText(['Coast','Coast'])
  await expect(block.locator('.co-rename strong')).toHaveText(['Sunset','Sunset'])
  await expect(block.locator('.co-bookmark .co-address')).toHaveText(['/p/18/coast','/p/18/coast'])
  await expect(block.locator('.before-scene .co-page')).toContainText('404')
  await block.locator('.flip').click()
  await expect(block.locator('.co-location .co-address')).toHaveText(['/p/18/coast','/p/18/sunset'])
  await expect(block.locator('.after-scene .co-page')).toHaveText('Sunset')
  const prints=block.locator('.after-scene .co-print')
  await expect(prints).toHaveCount(2)
  expect(await prints.first().innerHTML()).toEqual(await prints.last().innerHTML())
})

for(const touch of [false,true]){
  test.describe(touch?'tap the old bookmark':'open the old bookmark with a keyboard',()=>{
    test.use({hasTouch:touch,isMobile:touch,viewport:{width:touch?320:1280,height:820},reducedMotion:'no-preference'})
    test('rename the print, open its old address and keep the ID in place',async({page})=>{
      const old=touch?'kueste':'coast',current=touch?'abendrot':'sunset'
      const name=touch?'Abendrot':'Sunset'
      await openOrder(page,(touch?'de':'index')+'.html?qty=7#before-links')
      const block=page.locator('[data-example=links]')
      const location=block.locator('.co-location .co-address')
      const addresses=()=>location.allTextContents()
      const positions=()=>block.locator('.co-window .co-address b').evaluateAll(nodes=>
        nodes.map(n=>[n.getBoundingClientRect().x,n.getBoundingClientRect().y]))
      const oldAddress='/p/18/'+old,newAddress='/p/18/'+current
      await expect(block).toHaveAttribute('data-cue','original')
      expect(await addresses()).toEqual([oldAddress,oldAddress])
      const start=await positions()
      for(const [x] of start)expect(x).toBeCloseTo(start[0][0],0)
      await page.clock.runFor(950)
      await expect(block).toHaveAttribute('data-cue','rename')
      expect(await addresses()).toEqual([newAddress,newAddress])
      await page.clock.runFor(1210)
      await expect(block).toHaveAttribute('data-cue','open')
      expect(await addresses()).toEqual([oldAddress,oldAddress])
      await page.clock.runFor(500)
      await expect(block.locator('.co-missing')).toBeVisible()
      expect(await addresses()).toEqual([oldAddress,newAddress])
      expect(await positions()).toEqual(start)
      await block.locator('.flip').click()
      await page.clock.runFor(880)
      // The script clock does not advance the browser's CSS wipe. Let it expose the whole button.
      await block.locator('.after-scene').evaluate(node=>Promise.all(node.getAnimations().map(a=>a.finished)))
      expect(await positions()).toEqual(start)
      const bookmark=block.locator('.after-scene .co-bookmark')
      if(touch)await bookmark.tap()
      else await bookmark.press('Enter')
      await expect(block).not.toHaveAttribute('data-playing',/.+/)
      expect(await addresses()).toEqual([oldAddress,oldAddress])
      const result=block.locator('.after-scene .co-result')
      const art=await result.locator('svg').boundingBox()
      await page.clock.runFor(680)
      await expect(block).toHaveAttribute('data-cue','resolved')
      expect(await addresses()).toEqual([oldAddress,newAddress])
      expect(await result.locator('svg').boundingBox()).toEqual(art)
      await expect(result).toHaveText(name)
      await expect(bookmark.locator('.co-address')).toHaveText(oldAddress)
      await expect(block.locator('.wipe')).toHaveValue('100')
      await expect(page).toHaveURL(/#after-links$/)
      await expect(page.locator('#qty')).toHaveValue('7')
      expect(await positions()).toEqual(start)
    })
  })
}
