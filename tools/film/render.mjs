import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {copyFileSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {join, resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {chromium} from '@playwright/test'
import postcss from 'postcss'

const work = resolve('exports/film')
const project = join(work, 'cycle')
const read = file => readFileSync(file, 'utf8')
const write = (file, data) => writeFileSync(join(project, file), data)
mkdirSync(project, {recursive: true})

// Use the rendered introduction and its accessible phrase-to-stage associations.
async function introduction() {
  const browser = await chromium.launch({args: ['--enable-automation']})
  try {
    const session = await browser.newBrowserCDPSession()
    const {arguments: [chrome]} = await session.send('Browser.getBrowserCommandLine')
    process.env.HYPERFRAMES_BROWSER_PATH ??= chrome
    const page = await browser.newPage({reducedMotion: 'reduce', colorScheme: 'light', viewport: {width: 1920, height: 960}})
    await page.goto(pathToFileURL('dist/index.html').href)
    await page.locator('#lead [data-paired]').first().waitFor()
    await page.addStyleTag({path: 'tools/cycle.css'})
    const {html, phrases} = await page.evaluate(() => {
      const flow = document.querySelector('#flow').cloneNode(true)
      flow.querySelectorAll('.choices, #history').forEach(node => node.remove())
      const buttons = [...flow.querySelectorAll('.phase-button')]
      for (const button of buttons) {
        for (const attr of ['aria-current', 'aria-controls', 'aria-label']) button.removeAttribute(attr)
      }
      const lead = document.querySelector('#lead')
      const phrases = [...lead.querySelectorAll('[data-paired]')].map(({id, textContent}) => {
        const button = buttons.find(b => b.getAttribute('aria-describedby').split(' ').includes(id))
        if (!button) throw Error('Missing stage for ' + id)
        return {id, stage: buttons.indexOf(button) + 1, words: textContent}
      })
      const main = document.createElement('main')
      main.innerHTML = '<div id="hero">' + lead.outerHTML + flow.outerHTML + '</div>'
      document.body.replaceChildren(main)
      return {phrases, html: main.firstChild.innerHTML}
    })
    // Keep the original declarations, including shorthands containing CSS variables.
    const css = postcss.parse((await page.locator('style').allTextContents()).join('\n'))
    const rules = []
    css.walkAtRules(rule => { if (rule.name !== 'media') rule.remove() })
    css.walkRules(rule => { rules.push(rule) })
    const used = await page.evaluate(styles => styles.map(({media, selectors}) =>
      (!media || matchMedia(media).matches) && selectors.some(selector =>
        CSS.supports('selector(' + selector + ')') && document.querySelector(selector.replace(/::?(before|after)\b/g, '')))
    ), rules.map(rule => ({media: rule.parent.params, selectors: rule.selectors})))
    const active = rules.filter((_, index) => used[index])
    for (const rule of active) {
      rule.walkDecls(/^(transition|animation)/, decl => decl.remove())
      rule.walkDecls('z-index', decl => { if (decl.value === '-1') decl.value = '0' })
    }
    return {html, phrases, css: active.join('\n')}
  } finally {
    await browser.close()
  }
}

function hf(...args) {
  return execFileSync(resolve('tools/film/node_modules/.bin/hyperframes'), args, {
    env: {...process.env, HYPERFRAMES_NO_TELEMETRY: '1', HYPERFRAMES_NO_UPDATE_CHECK: '1',
      HYPERFRAMES_PYTHON: process.env.HYPERFRAMES_PYTHON || join(work, 'venv/bin/python')},
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit']
  })
}

function narration(phrases) {
  const wav = join(work, 'narration.wav')
  const script = join(work, 'narration.txt')
  writeFileSync(script, phrases.map(p => p.words).join(' '))
  hf('tts', '--text-file', script, '--voice', 'af_heart', '--speed', '1.08', '--output', wav, '--json')
  hf('transcribe', wav, '--dir', work, '--engine', 'whisper', '--model', 'base.en', '--language', 'en', '--json')
  const transcript = JSON.parse(read(join(work, 'transcript.json')))
  // Keep the guide's text. Only take timing from the local speech recognizer.
  const normalize = word => word.toLowerCase().replace(/[^a-z0-9]/g, '')
  const words = phrase => phrase.words.split(/\s+/).map(normalize).filter(Boolean)
  assert.deepEqual(transcript.map(w => normalize(w.text)), phrases.flatMap(words),
    'Check the voiceover against the guide before timing the highlights')
  let cursor = 0
  for (const phrase of phrases) {
    phrase.start = transcript[cursor].start
    cursor += words(phrase).length
  }
  const audio = join(project, 'voice.wav')
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', wav, '-af', 'loudnorm=I=-19:TP=-1.5:LRA=7', '-ar', '48000', audio])
  return Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', audio]))
}

const {html, css, phrases} = await introduction()
const seconds = narration(phrases)
const leadIn = 0.24
const duration = Math.ceil((seconds + leadIn + 0.4) * 30) / 30
const cues = phrases.map(({id, stage, start}) => ({id, stage, time: Number((leadIn + start).toFixed(3))}))
copyFileSync('tools/film/node_modules/gsap/dist/gsap.min.js', join(project, 'gsap.min.js'))
write('index.html', `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
  <meta name="viewport" content="width=1920, height=960">
  <script src="gsap.min.js"></script>
  <style>${css}
  ${read('tools/film/cycle.css')}</style>
</head><body>
<main id="frame" data-composition-id="cycle" data-width="1920" data-height="960" data-start="0" data-duration="${duration}">
  <div id="hero">${html}</div>
  <audio id="voice" data-start="${leadIn}" data-duration="${seconds}" data-track-index="1" src="voice.wav"></audio>
</main>
<script>
  const cues = ${JSON.stringify(cues)}
  const duration = ${duration}
  ${read('tools/film/timeline.js')}
</script></body></html>`)
console.table(cues)
console.log(hf('lint', project))
// Check the actual composition before paying for a full render.
const browser = await chromium.launch()
try {
  const page = await browser.newPage({viewport: {width: 1920, height: 960}})
  await page.goto(pathToFileURL(join(project, 'index.html')).href)
  const sheet = await page.locator('#hero').boundingBox()
  assert(sheet.x > 0 && sheet.y > 0, 'Introduction no longer fits the frame')
  const line = await page.locator('.back').evaluate(el => getComputedStyle(el).borderTopWidth)
  assert(parseFloat(line) > 0, 'Missing return arrow')
  for (const cue of cues) {
    const active = await page.evaluate(({time}) => {
      window.__timelines.cycle.seek(time + 0.14)
      const lit = [...document.querySelectorAll('[data-paired]')].filter(el => el.style.getPropertyValue('--lit') === '100%')
      return lit.map(el => el.id || Number(el.querySelector('span').textContent))
    }, cue)
    assert.deepEqual(active, [cue.id, cue.stage], 'Only the current phrase and its stage should light up')
  }
} finally {
  await browser.close()
}
const movie = resolve('exports/affordance-cycle-voice.mp4')
console.log(hf('render', project, '--output', movie, '--fps', '30', '--workers', '3', '--no-browser-gpu', '--quiet'))
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', movie, '-c:v', 'copy', '-an', '-movflags', '+faststart',
  'exports/affordance-cycle-quick.mp4'])
