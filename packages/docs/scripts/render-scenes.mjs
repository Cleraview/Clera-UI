import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const base = (process.env.STORYBOOK_URL ?? 'http://localhost:6006').replace(
  /\/$/,
  ''
)
const here = path.dirname(fileURLToPath(import.meta.url))
const assets = path.resolve(here, '../src/assets/foundations')
const filters = process.argv.slice(2).map(arg => arg.toLowerCase())

const kebab = value =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const response = await fetch(`${base}/index.json`).catch(() => null)
if (!response?.ok) {
  console.error(
    `Storybook is not reachable at ${base}. Start it or set STORYBOOK_URL.`
  )
  process.exit(1)
}

const { entries } = await response.json()
const scenes = Object.values(entries)
  .filter(entry => entry.type === 'story' && entry.title.startsWith('Scenes/'))
  .map(entry => ({
    id: entry.id,
    file: path.join(
      assets,
      kebab(entry.title.slice('Scenes/'.length)),
      `${kebab(entry.name)}.png`
    ),
  }))
  .filter(
    scene =>
      !filters.length || filters.some(filter => scene.id.includes(filter))
  )

const browser = await chromium.launch({
  channel: process.env.SCENES_BROWSER ?? 'chrome',
})
const context = await browser.newContext({
  viewport: { width: 1200, height: 900 },
  deviceScaleFactor: 2,
})
await context.addInitScript(() => localStorage.setItem('theme', 'light'))
const page = await context.newPage()

for (const scene of scenes) {
  await page.goto(`${base}/iframe.html?id=${scene.id}&viewMode=story`, {
    timeout: 180_000,
    waitUntil: 'domcontentloaded',
  })
  const element = page.locator('[data-scene]').first()
  await element.waitFor({ timeout: 180_000 })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(300)
  await mkdir(path.dirname(scene.file), { recursive: true })
  await element.screenshot({
    path: scene.file,
    omitBackground: true,
    animations: 'disabled',
  })
  console.log(path.relative(process.cwd(), scene.file))
}

await browser.close()
console.log(`Rendered ${scenes.length} scene${scenes.length === 1 ? '' : 's'}.`)
