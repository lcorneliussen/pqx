import {test,expect} from '@playwright/test'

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
