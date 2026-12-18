import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdir, mkdtemp, rm, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join, resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {chromium} from '@playwright/test'

const language = process.argv[2] ?? 'en'
assert(['en', 'de'].includes(language), 'Use npm run export:cycle -- en or de')
const file = language === 'en' ? 'index' : language
const output = resolve('exports/affordance-cycle' + (language === 'en' ? '' : '-' + language))
const fps = 25

// Sample only the fades. A held frame has a duration in the FFmpeg timeline.
async function film(page, directory) {
  await page.goto(pathToFileURL('dist/' + file + '.html').href)
  const phrases = page.locator('#lead p [data-paired]')
  const buttons = page.locator('#cycle .phase-button')
  await phrases.first().waitFor()
  await page.addStyleTag({path: 'tools/cycle.css'})
  await page.evaluate(async () => {
    await document.fonts.ready
    document.getAnimations().forEach(animation => animation.finish())
  })

  const layout = () => page.locator('#hero, #lead h1, #lead p [data-paired], #cycle .phase-button, #cycle b')
    .evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()))
  const bounds = await layout()
  const [sheet] = bounds
  assert(sheet.x > 0 && sheet.y > 0, 'Introduction no longer fits the frame')
  for (const rect of bounds.slice(1)) {
    assert(rect.width && rect.height && rect.left >= sheet.left && rect.right <= sheet.right &&
      rect.top >= sheet.top && rect.bottom <= sheet.bottom, 'Text outside the sheet')
  }

  const shots = []
  async function frame(hold = 1) {
    const name = shots.length + '.png'
    await page.screenshot({path: join(directory, name)})
    shots.push('file ' + name + '\nduration ' + hold / fps)
  }

  // Pause the real hover transitions, then seek through them without using wall time.
  async function fade(hold, returning = false) {
    const frames = returning ? 24 : 12
    for (let i = 1; i <= frames; i++) {
      await page.evaluate(({progress, returning}) => {
        for (const animation of document.getAnimations()) {
          if (progress === 1) {
            animation.finish()
          } else {
            const {delay, duration} = animation.effect.getTiming()
            animation.pause()
            animation.currentTime = delay + duration * progress
          }
        }
        if (returning) document.querySelector('.back').style.setProperty('--trace', (115 - 150 * progress) + '%')
      }, {progress: i / frames, returning})
      await frame(i === frames ? hold : 1)
    }
    assert.deepEqual(await layout(), bounds, 'Highlighting moved the text or the stages')
  }

  await frame(12)
  const seen = new Set()
  let previous
  const stages = await buttons.count()
  for (const phrase of await phrases.all()) {
    await phrase.hover()
    const pair = await page.locator('#cycle .phase-button[data-paired=true]').evaluate(button => ({
      stage: [...button.closest('ol').querySelectorAll('.phase-button')].indexOf(button) + 1,
      label: button.textContent,
      phrases: button.getAttribute('aria-describedby').split(' ')
    }))
    assert(pair.phrases.includes(await phrase.getAttribute('id')), 'Wrong highlighted stage')
    const words = await phrase.textContent()
    console.log(pair.label, '←', words)
    const hold = Math.round(fps * (0.65 + 0.21 * words.split(/\s+/).length))
    await fade(hold, previous === stages && pair.stage === 1)
    previous = pair.stage
    seen.add(pair.stage)
  }
  assert.equal(stages, 6)
  assert.equal(seen.size, stages, 'Every stage needs a highlight')
  await page.mouse.move(0, 0)
  await fade(1)
  await writeFile(join(directory, 'shots.txt'), shots.join('\n') + '\n')
}

function encode(directory) {
  const run = (...args) => execFileSync('ffmpeg', [
    '-v', 'error', '-y', '-f', 'concat', '-i', 'shots.txt', ...args
  ], {cwd: directory, stdio: 'inherit'})
  run('-vf', 'fps=' + fps, '-c:v', 'libx264', '-crf', '15', '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart', output + '.mp4')
  // Keep the pauses as GIF frame delays. A shared palette keeps the backdrop still.
  const scale = 'scale=1280:-2:flags=lanczos'
  run('-vf', scale + ',palettegen', '-frames:v', '1', 'palette.png')
  run('-i', 'palette.png', '-filter_complex',
    '[0:v]' + scale + '[small];[small][1:v]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle',
    '-fps_mode', 'vfr', '-loop', '0', '-final_delay', '4', output + '.gif')
}

await mkdir('exports', {recursive: true})
const directory = await mkdtemp(join(tmpdir(), 'cycle-'))
try {
  const browser = await chromium.launch()
  try {
    // Reduced motion stops the order demo while we hover the explanation.
    const page = await browser.newPage({viewport: {width: 1280, height: 640},
      deviceScaleFactor: 1.5, colorScheme: 'light', reducedMotion: 'reduce'})
    await film(page, directory)
  } finally {
    await browser.close()
  }
  encode(directory)
  console.log('Saved', output + '.mp4', 'and', output + '.gif')
} finally {
  await rm(directory, {recursive: true, force: true})
}
