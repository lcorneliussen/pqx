import {test, expect} from '@playwright/test'
import {openOrder} from './order.mjs'

const example=(page,id)=>page.locator('[data-example="'+id+'"]')

for(const [file,label] of [['index.html','Example'],['de.html','Beispiel']]){
  test(file+' leads with the principle and keeps its comparison secondary',async({page})=>{
    await openOrder(page,file+'#principles')
    for(const width of [320,390,768,880,1280]){
      await page.setViewportSize({width,height:820})
      const failures=await page.locator('.group article').evaluateAll((articles,label)=>articles.flatMap(article=>{
        const title=article.querySelector('h3')
        const text=article.querySelector('.advice')
        const sample=article.querySelector('.proof-block')
        const link=sample.querySelector('h4 a')
        const body=text.getBoundingClientRect()
        const box=sample.getBoundingClientRect()
        const size=el=>parseFloat(getComputedStyle(el).fontSize)
        const first=title.nextElementSibling===text&&text.nextElementSibling.contains(sample)
        const secondary=size(title)>size(text)&&size(text)>size(link)&&link.firstChild.textContent===label
        const layout=innerWidth>=880?box.left>body.right&&body.width>box.width:box.top>body.bottom
        return first&&secondary&&layout?[]:[article.id]
      }),label)
      expect(failures,'viewport '+width).toEqual([])
    }
    await expect(example(page,'canvas').locator('h4 a')).toHaveAccessibleName(new RegExp(label+' .+'))
  })
}

test('each principle has its own comparison and can show the fix without changing the order',async({page})=>{
  await openOrder(page,'index.html?qty=7#principles')
  await expect(page.locator('#principles .advice:visible')).toHaveCount(21)
  await expect(example(page,'canvas')).toBeInViewport()
  const entries=page.locator('#principles article')
  await expect(entries).toHaveCount(21)
  const order=page.locator('#order')
  const original=await order.innerText()
  for(let i=0;i<21;i++){
    const article=entries.nth(i)
    const block=article.locator('[data-example]')
    const id=await block.getAttribute('data-example')
    const slider=block.getByRole('slider')
    await expect(article.locator('h3')).toBeInViewport()
    await expect(slider).toHaveValue('0')
    const permalink=block.locator('h4 a')
    await expect(permalink).toHaveAttribute('href','#before-'+id)
    await expect(page.locator('#before-'+id)).toBeVisible()
    await expect(page.locator('#after-'+id)).toBeHidden()
    const position=await block.boundingBox()
    await block.getByRole('button',{name:'Show the fix'}).click()
    await expect(slider).toHaveValue('100')
    await expect(slider).toHaveAttribute('aria-valuetext','After')
    await expect(page.locator('#before-'+id)).toBeHidden()
    await expect(page.locator('#after-'+id)).toBeVisible()
    await expect(permalink).toHaveAttribute('href','#after-'+id)
    await expect(page).toHaveURL(new RegExp('#after-'+id+'$'))
    expect(await block.boundingBox()).toEqual(position)
    await expect(order).not.toBeInViewport()
    await expect(page.locator('#qty')).toHaveValue('7')
    if(i<20){
      await article.locator('.next-principle').click()
      const next=await entries.nth(i+1).getAttribute('id')
      await expect(page).toHaveURL(url=>url.hash==='#'+next)
    }
    else await expect(article.locator('.next-principle')).toHaveCount(0)
  }
  expect(await order.innerText()).toBe(original)
  await expect(page.locator('#principles [data-example].fixed')).toHaveCount(21)
})

test('dragging the divider wipes the picture, with a stable caption area below it',async({page})=>{
  await openOrder(page,'index.html?qty=7#before-saving')
  const block=example(page,'saving')
  const slider=block.getByRole('slider')
  const before=block.locator('.before-scene')
  const after=block.locator('.after-scene')
  await expect(before.locator('.ex-quantity b')).toHaveText('9')
  await expect(before.locator('.ex-total')).toHaveText('€450')
  await expect(after.locator('.ex-quantity b')).toHaveText('10')
  await expect(after.locator('.ex-total')).toHaveText('€500')
  const {x,y,width,height}=await before.boundingBox()
  expect(await after.boundingBox()).toEqual({x,y,width,height})
  expect((await slider.boundingBox()).height).toEqual(height)
  await page.mouse.move(x-4,y+height/2)
  await page.mouse.down()
  await page.mouse.move(x+width/2,y+height/2,{steps:10})
  await expect(slider).toHaveValue('50')
  const middle=await block.locator('.proof-bar').boundingBox()
  expect(middle.x+middle.width/2).toBeCloseTo(x+width/2,0)
  await expect(after).toHaveCSS('clip-path',/50%/)
  await page.mouse.move(x+width+1,y+height/2,{steps:10})
  await page.mouse.up()
  await expect(slider).toHaveValue('100')
  await expect(page.locator('#after-saving')).toBeInViewport()
  await expect(page).toHaveURL(/#after-saving$/)
  await block.getByRole('button',{name:'Show before'}).click()
  await expect(slider).toHaveValue('0')
  await expect(slider).toHaveAttribute('aria-describedby','before-saving')
  expect(await before.boundingBox()).toEqual({x,y,width,height})
})

test('the keyboard can open a fix, compare it and switch languages on that example',async({page})=>{
  await openOrder(page,'index.html#before-paging')
  const block=example(page,'paging')
  const flip=block.getByRole('button')
  await flip.focus()
  await page.keyboard.press('Enter')
  await expect(flip).toBeFocused()
  await page.keyboard.press('Tab')
  const slider=block.getByRole('slider')
  await expect(slider).toBeFocused()
  await expect(slider).toHaveAccessibleName('Compare before and after')
  await expect(slider).toHaveValue('100')
  await slider.press('Home')
  await expect(slider).toHaveValue('0')
  await slider.press('ArrowRight')
  await expect(slider).toHaveValue('1')
  await slider.press('End')
  await expect(page).toHaveURL(/#after-paging$/)
  await page.locator('#language').click()
  await expect(page.locator('html')).toHaveAttribute('lang','de')
  await expect(page.locator('#after-paging')).toBeInViewport()
  await expect(slider).toHaveValue('100')
  await expect(slider).toHaveAttribute('aria-valuetext','Nachher')
  await expect(slider).toHaveAccessibleDescription(/beide Drucke/)
  await expect(block.locator('.after-scene')).toContainText('Stilles Wasser')
})

test('a direct link and ordinary scrolling keep the result and the header intact',async({page})=>{
  await openOrder(page,'de.html#after-reach')
  await expect(page.locator('#after-reach')).toBeInViewport()
  const slider=example(page,'reach').getByRole('slider')
  await expect(slider).toHaveValue('100')
  await page.evaluate(()=>window.scrollTo(0,0))
  await expect(page.locator('header .brand b')).toBeInViewport()
  await expect(page.locator('#order')).toBeInViewport()
  await expect(page.locator('#qty')).toHaveValue('8')
  await expect(slider).toHaveValue('100')
})

for(const file of ['index.html','de.html']){
  test('both versions fit a narrow screen without moving their neighbours in '+file,async({page})=>{
    await openOrder(page,file+'#principles')
    await expect(page.locator('#principles .proof-block:visible')).toHaveCount(21)
    for(const width of [320,390,768,1024,1440]){
      await page.setViewportSize({width,height:820})
      const errors=await page.evaluate(()=>{
        const blocks=[...document.querySelectorAll('.proof-block')]
        const dimensions=()=>blocks.map(block=>[block.offsetTop,block.offsetHeight,block.offsetWidth])
        const failures=[]
        for(const box of document.querySelectorAll('.proof-scene')){
          if(box.scrollWidth>box.clientWidth+1)failures.push([box.closest('[data-example]').dataset.example,box.scrollWidth,box.clientWidth])
        }
        const sizes=dimensions()
        for(const block of blocks)block.querySelector('.flip').click()
        if(document.documentElement.scrollWidth>innerWidth)failures.push('page overflow')
        if(JSON.stringify(sizes)!==JSON.stringify(dimensions()))failures.push('layout shift')
        return failures
      })
      expect(errors,'viewport '+width).toEqual([])
    }
  })
}

test.describe('touch',()=>{
  test.use({hasTouch:true,isMobile:true,viewport:{width:390,height:844},colorScheme:'dark'})
  test('a vertical swipe scrolls past an example, a horizontal swipe compares it',async({page})=>{
    await page.goto(new URL('../../dist/de.html#before-commit',import.meta.url).href)
    const block=example(page,'commit')
    const slider=block.getByRole('slider')
    const box=await block.locator('.before-scene').boundingBox()
    const finger=await page.context().newCDPSession(page)
    const touch=(type,x,y)=>finger.send('Input.dispatchTouchEvent',{
      type,touchPoints:type==='touchEnd'?[]:[{x:box.x+x,y:box.y+y}]
    })
    await touch('touchStart',3,110)
    await touch('touchMove',box.width*.5,110)
    await touch('touchMove',box.width,111)
    await touch('touchEnd')
    await expect(slider).toHaveValue('100')
    await expect(page).toHaveURL(/#after-commit$/)
    const start=await page.evaluate(()=>window.scrollY)
    await touch('touchStart',150,212)
    for(let i=1;i<=10;i++)await touch('touchMove',150+i,212-16*i)
    await touch('touchEnd')
    await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBeGreaterThan(start+60)
    await expect(slider).toHaveValue('100')
    await expect(page).toHaveURL(/#after-commit$/)
  })
})

test.describe('static comparisons',()=>{
  test.use({javaScriptEnabled:false})
  test('show both examples and captions in reading order without controls',async({page})=>{
    await page.goto(new URL('../../dist/index.html',import.meta.url).href)
    await expect(page.locator('#principles .proof-scene:visible')).toHaveCount(42)
    const block=example(page,'paging')
    await expect(block.locator('.proof-scene:visible')).toHaveCount(2)
    await expect(block.locator('.proof-note:visible')).toHaveCount(2)
    await expect(block.getByRole('slider')).toHaveCount(0)
    await expect(block.getByRole('button')).toHaveCount(0)
    const ys=await block.locator('.proof-scene,.proof-note').evaluateAll(elements=>elements.map(node=>node.getBoundingClientRect().top))
    expect(ys).toEqual([...ys].sort((a,b)=>a-b))
  })
})

test('the quantity example separates saving a ten-print draft from sending it to the queue',async({page})=>{
  await openOrder(page,'index.html#before-commit')
  const block=example(page,'commit')
  for(const side of ['before','after']){
    const scene=block.locator('.'+side+'-scene')
    await expect(scene.locator('.ex-quantity b')).toHaveText('10')
    await expect(scene.locator('.ex-total')).toHaveText('€500')
    await expect(scene.locator('.ex-plus')).toHaveText('+')
    await expect(scene.locator('.ex-button')).toHaveText('Send to print')
  }
  await expect(block.locator('.before-scene .ex-bottom')).toContainText('Demo only')
  await expect(block.locator('.after-scene .ex-bottom')).toContainText('Quantity saves automatically.')
})

test.describe('example links on touch screens',()=>{
  test.use({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'})
  test('a long principle and its example each open at their own heading on either side',async({page})=>{
    await openOrder(page,'index.html#just-edit-it')
    const block=example(page,'edit')
    const heading=block.locator('h4 a')
    const title=page.locator('#just-edit-it h3')
    await expect(title).toBeInViewport()
    const bar=await page.locator('.catalog-index').boundingBox()
    const top=(await title.boundingBox()).y
    expect(top).toBeGreaterThanOrEqual(bar.height)
    await expect(block.locator('.before-scene')).not.toBeInViewport()
    for(const side of ['after','before']){
      await block.locator('.flip').tap()
      await expect(heading).toHaveAttribute('href','#'+side+'-edit')
      await expect(page).toHaveURL(url=>url.hash==='#'+side+'-edit')
      await heading.tap()
      const y=(await heading.boundingBox()).y
      expect(y).toBeGreaterThanOrEqual(bar.height)
      expect(y).toBeLessThan(bar.height+30)
      await expect(block.locator('.before-scene')).toBeInViewport({ratio:1})
      await expect(page.locator('#'+side+'-edit')).toBeInViewport()
      await page.reload()
      await expect(block.locator('.wipe')).toHaveValue(side==='after'?'100':'0')
      expect((await heading.boundingBox()).y).toBeCloseTo(y,0)
      await expect(block.locator('.before-scene')).toBeInViewport({ratio:1})
    }
    await page.goto(new URL('../../dist/index.html#just-edit-it',import.meta.url).href)
    expect((await title.boundingBox()).y).toBeCloseTo(top,0)
  })
})

test('a direct caption link lands on the whole example even if the browser realigns the fragment',async({page})=>{
  await page.addInitScript(()=>{
    window.addEventListener('DOMContentLoaded',()=>{
      window.initialOrderHeight=document.querySelector('#order')?.getBoundingClientRect().height
    })
  })
  for(const [width,file] of [[390,'de.html#before-saving'],[1366,'index.html#after-paging']]){
    await page.setViewportSize({width,height:820})
    await page.goto(new URL('../../dist/'+file,import.meta.url).href)
    const note=page.locator(new URL(page.url()).hash)
    await expect(note).toBeInViewport()
    const height=await page.locator('#order').evaluate(node=>node.getBoundingClientRect().height)
    expect(await page.evaluate(()=>window.initialOrderHeight)).toBe(height)
    // WebKit can apply the native fragment position again after the page load handler runs.
    const positions=await note.evaluate(node=>{
      const article=node.closest('article')
      const start=article.getBoundingClientRect().top
      node.scrollIntoView()
      return [start,article.getBoundingClientRect().top]
    })
    expect(Math.abs(positions[1]-positions[0])).toBeLessThan(1)
    const article=note.locator('xpath=ancestor::article')
    await expect(article.locator('h4')).toBeInViewport()
    if(width>880)await expect(article.locator('h3')).toBeInViewport()
    // The invisible range leaves the scrollable list exposed. Check the picture and grip.
    const picture=note.locator('xpath=ancestor::article')
    await expect(picture.locator('.before-scene')).toBeInViewport({ratio:1})
    await expect(picture.locator('.proof-bar svg')).toBeInViewport({ratio:1})
  }
})

for(const [width,file] of [[1280,'index.html'],[320,'de.html']]){
  test('the recipe title moves from the toolbar to the ingredients at '+width+'px',async({page})=>{
    await page.setViewportSize({width,height:820})
    await page.goto(new URL('../../dist/'+file+'#before-align',import.meta.url).href)
    const block=example(page,'align')
    const relation=async side=>block.locator('.'+side+'-scene .recipe').evaluate(el=>{
      const [tools,title,ingredients]=[...el.children].map(node=>node.getBoundingClientRect())
      return {above:title.top-tools.bottom,below:ingredients.top-title.bottom,
        ingredients:ingredients.top,toolbar:tools.height,title:title.height}
    })
    const before=await relation('before')
    expect(before.above).toBeLessThan(before.below)
    await block.locator('.flip').click()
    await expect(block.locator('.wipe')).toHaveValue('100')
    const after=await relation('after')
    expect(after.above).toBeGreaterThan(after.below)
    expect(after.toolbar).toBeLessThan(before.toolbar)
    expect(after.title).toBeGreaterThan(before.title)
    expect(after.ingredients).toBeCloseTo(before.ingredients,0)
  })
}
