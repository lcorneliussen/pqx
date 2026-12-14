import {test, expect} from '@playwright/test'

const address=link=>new URL('../../dist/'+link,import.meta.url).href
const block=(page,id='canvas')=>page.locator('[data-example="'+id+'"]')

async function moveTo(example,y){
  await example.locator('.before-scene').evaluate(async(el,y)=>{
    scrollBy(0,el.getBoundingClientRect().top-y)
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
  },y)
}

for(const [file,width,principle] of [
  ['index.html',1280,'nobody-wants-paging'],['de.html',390,'niemand-will-blaettern']
]){
  test(file+' keeps the current principle on refresh and clears the address back at the top',async({page})=>{
    await page.setViewportSize({width,height:840})
    const url=address(file+'?qty=7')
    await page.goto(url+'#after-canvas')
    const length=await page.evaluate(()=>history.length)
    const title=page.locator('#'+principle+' h3')
    await title.evaluate(el=>scrollBy(0,el.getBoundingClientRect().top+130))
    const y=await page.evaluate(()=>scrollY)
    await expect(page).toHaveURL(url+'#'+principle)
    expect(await page.evaluate(()=>[scrollY,history.length])).toEqual([y,length])
    await page.reload()
    await expect(title).toBeInViewport()
    await expect(page.locator('#qty')).toHaveValue('7')
    await page.evaluate(()=>scrollTo(0,0))
    await expect(page).toHaveURL(url)
    await page.reload()
    await expect(page.locator('h1')).toBeInViewport()
  })
}

test.describe('comparisons follow the reader',()=>{
  test.use({reducedMotion:'no-preference',viewport:{width:1280,height:840}})

  test('backing up after a direct link restores the normal scroll range and example link',async({page})=>{
    await page.goto(address('index.html#before-edit'))
    const edit=block(page,'edit')
    const title=edit.locator('h4 a')
    await expect(title).toHaveAttribute('href','#before-edit')
    await expect(page).toHaveURL(/#before-edit$/)
    await moveTo(edit,530)
    await moveTo(edit,250)
    await expect(title).toHaveAttribute('href','#after-edit')
    expect(Number(await edit.getByRole('slider').inputValue())).toBeLessThan(100)
    await moveTo(edit,530)
    await expect(title).toHaveAttribute('href','#before-edit')
  })

  test('scrolling across a picture reveals the fix and reverses without touching the order',async({page})=>{
    const url=address('index.html?qty=7')
    await page.goto(url)
    const canvas=block(page)
    const range=canvas.getByRole('slider')
    await moveTo(canvas,530)
    await expect(range).toHaveValue('0')
    await moveTo(canvas,220)
    const part=Number(await range.inputValue())
    expect(part).toBeGreaterThan(0)
    expect(part).toBeLessThan(100)
    await moveTo(canvas,100)
    await expect(range).toHaveValue('100')
    await expect(page).toHaveURL(url+'#dont-start-a-funeral-with-logistics')
    await expect(canvas.locator('#after-canvas')).toBeVisible()
    await moveTo(canvas,530)
    await expect(range).toHaveValue('0')
    await expect(page.locator('#qty')).toHaveValue('7')
    await expect(page.locator('.entry')).toHaveText('No command yet.')
  })

  test('a direct drag takes over just that comparison and stays put after scrolling away',async({page})=>{
    await page.goto(address('index.html#principles'))
    const canvas=block(page)
    const slider=canvas.getByRole('slider')
    await expect(slider).toHaveValue('0')
    await moveTo(canvas,200)
    const picture=await canvas.locator('.before-scene').boundingBox()
    const {x,y,width,height}=picture
    await page.mouse.move(x+width/2,y+height/2)
    await page.mouse.down()
    await page.mouse.move(x+.32*width,y+height/2,{steps:5})
    await page.mouse.up()
    await expect(slider).toHaveValue('32')
    await expect(page.locator('#principles .wipe:visible')).toHaveCount(21)
    await moveTo(block(page,'paging'),80)
    await expect(block(page,'paging').getByRole('slider')).toHaveValue('100')
    await expect(page).toHaveURL(/#nobody-wants-paging$/)
    await moveTo(canvas,80)
    await expect(slider).toHaveValue('32')
    await expect(page).toHaveURL(/#dont-start-a-funeral-with-logistics$/)
    await moveTo(canvas,480)
    await expect(slider).toHaveValue('32')
  })

  test('release at the starting value still takes over and updates the link',async({page})=>{
    await page.goto(address('index.html#principles'))
    const canvas=block(page)
    const slider=canvas.getByRole('slider')
    const picture=await canvas.locator('.before-scene').boundingBox()
    await page.mouse.click(picture.x,picture.y+picture.height/2)
    await expect(page).toHaveURL(/#before-canvas$/)
    await moveTo(canvas,0)
    await expect(slider).toHaveValue('0')
  })

  test('Next opens on the problem. A button or keyboard choice survives later scrolling',async({page})=>{
    await page.goto(address('index.html#before-canvas'))
    const canvas=block(page)
    await canvas.locator('.flip').click()
    await page.locator('.next-principle').first().click()
    const next=block(page,'align')
    const slider=next.getByRole('slider')
    await expect(slider).toHaveValue('0')
    await expect(next.locator('.before-scene')).toBeInViewport()
    await moveTo(next,0)
    await expect(slider).toHaveValue('100')
    await slider.press('Home')
    await slider.press('ArrowRight')
    await page.keyboard.press('Tab')
    await moveTo(canvas,550)
    await expect(canvas.getByRole('slider')).toHaveValue('100')
    await moveTo(next,30)
    await expect(slider).toHaveValue('1')
  })

  test.describe('touch',()=>{
    test.use({hasTouch:true,isMobile:true,viewport:{width:390,height:844}})
    test('a vertical swipe follows the page and tapping a point on the divider stops the automatic reveal',async({page})=>{
      await page.goto(address('de.html?qty=9#principles'))
      const canvas=block(page)
      const slider=canvas.getByRole('slider')
      const box=await canvas.locator('.before-scene').boundingBox()
      const finger=await page.context().newCDPSession(page)
      const touch=(type,x,y)=>finger.send('Input.dispatchTouchEvent',{
        type,touchPoints:type==='touchEnd'?[]:[{x:box.x+x,y:box.y+y}]
      })
      await touch('touchStart',105,215)
      // Move the picture into the full reveal area, regardless of how the catalog links wrap.
      const distance=box.y-60
      const steps=Math.ceil(distance/18)
      for(let i=1;i<=steps;i++)await touch('touchMove',105+i,215-distance*i/steps)
      await touch('touchEnd')
      await expect(slider).toHaveValue('100')
      await expect(page).toHaveURL(/#direkt-zur-sache$/)
      await moveTo(canvas,470)
      await expect(slider).toHaveValue('0')
      const spot=await canvas.locator('.before-scene').boundingBox()
      await page.touchscreen.tap(spot.x+.38*spot.width,spot.y+110)
      await expect(slider).toHaveValue('38')
      await moveTo(canvas,5)
      await expect(slider).toHaveValue('38')
      await expect(page.locator('#qty')).toHaveValue('9')
    })
  })
})

test('reduced motion leaves scroll passive and keeps manual comparisons available',async({page})=>{
  await page.goto(address('index.html#principles'))
  const canvas=block(page)
  await moveTo(canvas,0)
  await expect(canvas.getByRole('slider')).toHaveValue('0')
  await canvas.locator('.flip').click()
  await expect(canvas.getByRole('slider')).toHaveValue('100')
})

test.describe('divider motion',()=>{
  test.use({reducedMotion:'no-preference',viewport:{width:1280,height:840}})

  test('small movements track the page at sub-percent precision and a large wheel tick crosses several frames',async({page})=>{
    await page.goto(address('index.html?qty=7'))
    const samples=await block(page).evaluate(async el=>{
      const picture=el.querySelector('.before-scene')
      const handle=el.querySelector('.proof-bar')
      const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
      const read=()=>{
        const box=picture.getBoundingClientRect()
        const bar=handle.getBoundingClientRect()
        const fraction=(bar.left+bar.width/2-box.left)/box.width
        const progress=(innerHeight*.51-box.top)/(innerHeight*.38)
        return {position:fraction,target:progress*progress*(3-2*progress)}
      }
      scrollBy(0,picture.getBoundingClientRect().top-innerHeight*.51)
      await frame()
      await frame()
      const fine=[]
      for(let i=0;i<8;i++){
        scrollBy(0,3)
        await frame()
        await frame()
        fine.push(read())
      }
      scrollBy(0,145)
      const coarse=[]
      for(let i=0;i<30;i++){
        await frame()
        coarse.push(read())
        if(Math.abs(read().position-read().target)<.0001)break
      }
      return {fine,coarse}
    })
    for(const {position,target} of samples.fine)expect(Math.abs(position-target)).toBeLessThan(.0001)
    const points=samples.coarse.map(s=>s.position)
    expect(points.length).toBeGreaterThan(3)
    expect(points.at(-1)).toBeCloseTo(samples.coarse.at(-1).target,3)
    for(let i=1;i<points.length;i++){
      expect(points[i]).toBeGreaterThanOrEqual(points[i-1])
      expect(points[i]-points[i-1]).toBeLessThan(.13)
    }
  })
})
