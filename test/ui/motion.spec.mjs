import {test, expect} from '@playwright/test'
import {openOrder,advanceToResult} from './order.mjs'

const ball=page=>page.locator('#server-ball')

// The test clock advances the simulated server. Scrub the actual browser
// animation separately so that we can check the path without timing sleeps.
async function at(page, leg, fraction){
  await expect(ball(page)).toHaveAttribute('data-leg',leg)
  return ball(page).evaluate((node,progress)=>{
    const [animation]=node.getAnimations()
    animation.pause()
    animation.currentTime=animation.effect.getTiming().duration*progress
    const box=node.getBoundingClientRect()
    return {x:box.x+box.width/2,y:box.y+box.height/2}
  },fraction)
}

async function expectLanding(page,position,step){
  const button=await page.locator('#cycle .phase-button').nth(step-1).boundingBox()
  expect(position.x).toBeCloseTo(button.x+button.width/2,0)
  expect(position.y).toBeCloseTo(button.y+button.height-1,0)
}

test.describe('server communication',()=>{
  test.use({reducedMotion:'no-preference'})

  for(const [width,height,file] of [[1280,860,'index.html'],[390,844,'de.html']]){
    test(`printing goes up to Command, through Event and Representation, then back to the card at ${width}px`,async({page})=>{
      await page.setViewportSize({width,height})
      await openOrder(page,file+'?qty=9')
      const order=page.locator('#order')
      await order.evaluate(node=>node.closest('figure').scrollIntoView({block:'start'}))
      const start=await order.boundingBox()
      await expect(ball(page)).toHaveCount(0)
      await page.locator('#send').click()
      const origin=await at(page,'command',0)
      expect(origin.y).toBeCloseTo(start.y+1,0)
      expect(origin.x).toBeGreaterThan(start.x)
      expect(origin.x).toBeLessThan(start.x+start.width)
      const rising=await at(page,'command',.2)
      expect(rising.y).toBeLessThan(origin.y)
      const command=await at(page,'command',1)
      expect(command.y).toBeLessThan(rising.y)
      await expectLanding(page,command,4)
      await expect(page.locator('#journal')).toContainText('SendToPrint')
      await page.clock.runFor(710)
      await expectLanding(page,await at(page,'event',0),4)
      await expectLanding(page,await at(page,'event',1),5)
      await expect(page.locator('#journal')).toContainText('PrintJobQueued')
      await page.clock.runFor(510)
      await expectLanding(page,await at(page,'representation',0),5)
      await expectLanding(page,await at(page,'representation',.36),6)
      const falling=await at(page,'representation',.74)
      expect(falling.y).toBeGreaterThan(command.y)
      expect(falling.y).toBeLessThan(start.y)
      const landed=await at(page,'representation',.85)
      expect(landed.y).toBeCloseTo(start.y+1,0)
      expect(landed.x).toBeGreaterThan(start.x)
      expect(landed.x).toBeLessThan(start.x+start.width)
      if(width<760){
        expect(rising.x).toBeLessThan(start.x)
        expect(falling.x).toBeGreaterThan(start.x+start.width)
      }
      await at(page,'representation',1)
      await expect(ball(page)).toHaveCSS('opacity','0')
      expect(await order.boundingBox()).toEqual(start)
      await page.clock.runFor(2110)
      await expect(ball(page)).toHaveCount(0)
    })
  }

  test('a rejected quantity returns directly from Command without showing an event',async({page})=>{
    await openOrder(page,'index.html#try-failure-2')
    await page.locator('#plus').click()
    await expect(ball(page)).toHaveCount(0)
    await page.clock.runFor(760)
    const launch=await at(page,'command',0)
    await page.clock.runFor(710)
    await expectLanding(page,await at(page,'rejected',0),4)
    expect(await at(page,'rejected',.85)).toEqual(launch)
    await expect(page.locator('#journal')).toContainText('0 events')
    await expect(page.getByRole('alert')).toBeVisible()
    await expect(page.locator('#saved')).toHaveCount(0)
  })

  test('pausing playback freezes the flight, and resizing keeps its target',async({page})=>{
    await openOrder(page,'index.html')
    for(const ms of [2000,1150,1600,520,520,2100])await page.clock.fastForward(ms)
    await expect(ball(page)).toHaveAttribute('data-leg','command')
    // Keep the command in flight even on a busy test machine.
    await ball(page).evaluate(node=>{
      const [a]=node.getAnimations()
      a.currentTime=100
      a.playbackRate=.01
      a.play()
    })
    await page.locator('#play').click()
    const state=()=>ball(page).evaluate(node=>node.getAnimations()[0].playState)
    await expect.poll(state).toBe('paused')
    await page.clock.fastForward(2500)
    await expect(ball(page)).toHaveAttribute('data-leg','command')
    await page.locator('#play').click()
    await expect.poll(state).toBe('running')
    await page.setViewportSize({width:390,height:844})
    await expect.poll(async()=>{
      const point=await at(page,'command',1)
      const box=await page.locator('#cycle .phase-button').nth(3).boundingBox()
      return Math.abs(point.x-box.x-box.width/2)
    }).toBeLessThan(.5)
    await page.clock.fastForward(1650)
    await expectLanding(page,await at(page,'event',1),5)
    await page.clock.fastForward(1750)
    await expectLanding(page,await at(page,'representation',.36),6)
  })
})

test('reduced motion keeps the written command and event without the ball',async({page})=>{
  await openOrder(page)
  await page.locator('#send').click()
  await expect(ball(page)).toBeHidden()
  await expect(page.locator('#journal')).toContainText('SendToPrint')
  await advanceToResult(page)
  await expect(ball(page)).toBeHidden()
  await expect(page.locator('#journal')).toContainText('PrintJobQueued')
})
