import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import axe, { type AxeResults } from 'axe-core'
import { expect, test as base, type Page } from '@playwright/test'
import {
  RESULTS_DIR,
  THEMES,
  UPDATE,
  WCAG_TAGS,
  baselineKey,
  readBaseline,
  readStories,
  type Theme,
} from './a11y'

const test = base.extend<object, { storyPage: Page }>({
  storyPage: [
    async ({ browser }, use) => {
      const context = await browser.newContext({ reducedMotion: 'reduce' })
      await context.addInitScript(() => {
        window.localStorage.setItem('theme', 'light')
        document.addEventListener('DOMContentLoaded', () => {
          const style = document.createElement('style')
          style.textContent =
            '*, *::before, *::after { transition: none !important; animation-duration: 0s !important; animation-delay: 0s !important; }'
          document.head.append(style)
        })
      })
      await context.addInitScript({ content: axe.source })
      const page = await context.newPage()
      await use(page)
      await context.close()
    },
    { scope: 'worker' },
  ],
})

interface PreviewChannel {
  once: (event: string, listener: () => void) => void
  emit: (event: string, payload: unknown) => void
}

declare global {
  interface Window {
    axe: { run: (...args: unknown[]) => Promise<AxeResults> }
    __STORYBOOK_PREVIEW__?: { channel: PreviewChannel }
  }
}

const baseline = readBaseline()

const showStory = async (page: Page, id: string) => {
  const rendered = page.url().includes('/iframe.html')
    ? await page.evaluate(
        storyId =>
          new Promise<boolean>(resolve => {
            const channel = window.__STORYBOOK_PREVIEW__?.channel
            if (!channel) return resolve(false)
            const done = () => resolve(true)
            channel.once('storyRendered', done)
            channel.once('storyErrored', done)
            channel.once('storyThrewException', done)
            channel.once('storyMissing', done)
            setTimeout(() => resolve(false), 10_000)
            channel.emit('setCurrentStory', { storyId, viewMode: 'story' })
          }),
        id
      )
    : false
  if (!rendered) {
    await page.goto(`/iframe.html?id=${id}&viewMode=story`)
    await page.waitForSelector('#storybook-root > *, body > [role="dialog"]', {
      state: 'attached',
    })
  }
}

const runAxe = (page: Page) =>
  page.evaluate(async tags => {
    for (let attempt = 0; ; attempt += 1) {
      try {
        return await window.axe.run(
          { exclude: [['#storybook-docs']] },
          {
            runOnly: { type: 'tag', values: tags },
            resultTypes: ['violations'],
          }
        )
      } catch (error) {
        if (attempt >= 40 || !String(error).includes('already running'))
          throw error
        await new Promise(resolve => setTimeout(resolve, 250))
      }
    }
  }, WCAG_TAGS)

const applyTheme = async (page: Page, theme: Theme) => {
  await page.evaluate(value => {
    const html = document.documentElement
    if (value === 'dark') html.setAttribute('data-theme', 'dark')
    else html.removeAttribute('data-theme')
  }, theme)
  await page.waitForTimeout(250)
}

for (const story of readStories()) {
  test(`${story.title} / ${story.name}`, async ({ storyPage: page }) => {
    await showStory(page, story.id)
    await page.evaluate(() => document.fonts.ready)

    const added: {
      theme: Theme
      rule: string
      help: string
      targets: string[]
    }[] = []

    for (const theme of THEMES) {
      await applyTheme(page, theme)
      const results = await runAxe(page)
      const key = baselineKey(story.id, theme)

      if (UPDATE) {
        mkdirSync(RESULTS_DIR, { recursive: true })
        writeFileSync(
          join(RESULTS_DIR, `${story.id}.${theme}.json`),
          JSON.stringify({
            key,
            rules: [...new Set(results.violations.map(v => v.id))].sort(),
          })
        )
        continue
      }

      const known = new Set(baseline[key] ?? [])
      results.violations
        .filter(v => !known.has(v.id))
        .forEach(v =>
          added.push({
            theme,
            rule: v.id,
            help: v.help,
            targets: v.nodes.slice(0, 5).map(n => n.target.join(' ')),
          })
        )
    }

    expect(added, `New accessibility violations in ${story.id}`).toEqual([])
  })
}
