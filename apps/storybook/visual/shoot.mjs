import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from '@playwright/test'

export const THEMES = ['light', 'dark']

const SERVE = join(import.meta.dirname, '..', 'e2e', 'serve.mjs')
const SETTLE_MS = 300
const STABLE_INTERVAL_MS = 250
const STABLE_ATTEMPTS = 8
const CHROME_ARGS = [
  '--disable-gpu',
  '--force-color-profile=srgb',
  '--disable-partial-raster',
  '--disable-lcd-text',
  '--font-render-hinting=none',
  '--disable-skia-runtime-opts',
  '--disable-checker-imaging',
]
const DISABLE_MOTION =
  '*, *::before, *::after { transition: none !important; animation-duration: 0s !important; animation-delay: 0s !important; caret-color: transparent !important; }'

export const shotName = (id, theme) => `${id}.${theme}.png`

export const readStories = (dir, filters) => {
  const index = JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8'))
  const wanted = filters.map(filter => filter.toLowerCase())
  return Object.values(index.entries)
    .filter(entry => entry.type === 'story' && entry.tags?.includes('test'))
    .filter(
      entry =>
        !wanted.length ||
        wanted.some(
          filter =>
            `${entry.title} / ${entry.name}`.toLowerCase().includes(filter) ||
            entry.id.includes(filter)
        )
    )
}

const startServer = (dir, port) =>
  new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [SERVE, dir, String(port)], {
      stdio: 'ignore',
    })
    const deadline = Date.now() + 15_000
    const poll = async () => {
      try {
        const response = await fetch(`http://127.0.0.1:${port}/index.json`)
        if (response.ok) return resolve(child)
      } catch {}
      if (Date.now() > deadline) {
        child.kill()
        return reject(new Error(`Static server on port ${port} did not start`))
      }
      setTimeout(poll, 200)
    }
    poll()
  })

const readManifest = out => {
  try {
    return JSON.parse(readFileSync(join(out, 'manifest.json'), 'utf8'))
  } catch {
    return { skipped: [], failed: {} }
  }
}

const channel = () =>
  process.env.PLAYWRIGHT_CHANNEL ?? (process.env.CI ? undefined : 'chrome')

const waitForImages = page =>
  page
    .waitForFunction(
      () =>
        [...document.images].every(
          image => image.complete && (image.naturalWidth > 0 || !image.src)
        ),
      undefined,
      { timeout: 10_000 }
    )
    .catch(() => {})

const capture = page =>
  page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' })

const stableShot = async page => {
  let previous = await capture(page)
  for (let attempt = 0; attempt < STABLE_ATTEMPTS; attempt += 1) {
    await page.waitForTimeout(STABLE_INTERVAL_MS)
    const next = await capture(page)
    if (next.equals(previous)) return next
    previous = next
  }
  return previous
}

const shootStory = async (page, baseUrl, story, out) => {
  await page.goto(`${baseUrl}/iframe.html?id=${story.id}&viewMode=story`)
  await page
    .waitForFunction(
      () =>
        ['finished', 'completed', 'errored', 'aborted'].includes(
          window.__STORYBOOK_PREVIEW__?.currentRender?.phase
        ),
      undefined,
      { timeout: 15_000 }
    )
    .catch(() => {})
  const skip = await page.evaluate(
    () =>
      window.__STORYBOOK_PREVIEW__?.currentRender?.story?.parameters?.chromatic
        ?.disableSnapshot === true
  )
  if (skip) return 'skipped'
  await page.evaluate(() => document.fonts.ready)
  await page.waitForLoadState('networkidle').catch(() => {})
  await waitForImages(page)
  await page.evaluate(() =>
    Promise.all(
      [...document.images].map(image => image.decode().catch(() => {}))
    )
  )
  await page.evaluate(() =>
    document.querySelectorAll('video').forEach(video => {
      video.pause()
      video.currentTime = 0
    })
  )
  for (const theme of THEMES) {
    await page.evaluate(value => {
      const html = document.documentElement
      if (value === 'dark') html.setAttribute('data-theme', 'dark')
      else html.removeAttribute('data-theme')
    }, theme)
    await page.waitForTimeout(SETTLE_MS)
    writeFileSync(join(out, shotName(story.id, theme)), await stableShot(page))
  }
  return 'shot'
}

export const shoot = async ({
  dir,
  out,
  stories,
  port,
  workers,
  label,
  reuse = false,
}) => {
  mkdirSync(out, { recursive: true })
  const manifest = reuse ? readManifest(out) : { skipped: [], failed: {} }
  const skipped = new Set(manifest.skipped)
  const todo = stories.filter(
    story =>
      !reuse ||
      (!skipped.has(story.id) &&
        !THEMES.every(theme =>
          existsSync(join(out, shotName(story.id, theme)))
        ))
  )

  if (todo.length) {
    console.log(`${label}: capturing ${todo.length} stories`)
    const server = await startServer(dir, port)
    const browser = await chromium.launch({
      channel: channel(),
      args: CHROME_ARGS,
    })
    const context = await browser.newContext({
      reducedMotion: 'reduce',
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 1,
    })
    await context.addInitScript(css => {
      let seed = 42
      Math.random = () => {
        seed = (seed + 0x6d2b79f5) | 0
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
      }
      window.localStorage.setItem('theme', 'light')
      document.addEventListener('DOMContentLoaded', () => {
        const style = document.createElement('style')
        style.textContent = css
        document.head.append(style)
      })
    }, DISABLE_MOTION)
    await context.route('**/*', route =>
      new URL(route.request().url()).hostname === '127.0.0.1'
        ? route.continue()
        : route.abort()
    )

    const queue = [...todo]
    let done = 0
    try {
      await Promise.all(
        Array.from({ length: Math.min(workers, todo.length) }, async () => {
          const page = await context.newPage()
          for (let story = queue.shift(); story; story = queue.shift()) {
            try {
              const shootOnce = () =>
                shootStory(page, `http://127.0.0.1:${port}`, story, out)
              const result = await shootOnce().catch(shootOnce)
              if (result === 'skipped') skipped.add(story.id)
              delete manifest.failed[story.id]
            } catch (error) {
              manifest.failed[story.id] = String(error).split('\n')[0]
            }
            done += 1
            if (done % 25 === 0 || done === todo.length)
              console.log(`${label}: ${done}/${todo.length}`)
          }
          await page.close()
        })
      )
    } finally {
      await browser.close()
      server.kill()
    }
  } else {
    console.log(`${label}: using ${stories.length} cached stories`)
  }

  manifest.skipped = [...skipped].sort()
  writeFileSync(join(out, 'manifest.json'), JSON.stringify(manifest, null, 2))
  return manifest
}
