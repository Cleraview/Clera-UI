import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from '@playwright/test'
import { withConsumer } from '../src/consumer.mjs'
import { PACKAGE_DIR, readJson, TARBALL, writeJson } from '../src/files.mjs'
import { run } from '../src/run.mjs'
import { serve } from '../src/static-server.mjs'

const TRANSPARENT = 'rgba(0, 0, 0, 0)'
const RENDER_TIMEOUT = 10_000
const browserChannel =
  process.env.PLAYWRIGHT_CHANNEL ?? (process.env.CI ? undefined : 'chrome')

const prepare = consumerDir => {
  fs.cpSync(path.join(PACKAGE_DIR, 'fixtures/vite'), consumerDir, {
    recursive: true,
  })
  const manifestFile = path.join(consumerDir, 'package.json')
  const manifest = readJson(manifestFile)
  manifest.dependencies['@clera/ui'] = `file:${TARBALL}`
  writeJson(manifestFile, manifest)
}

const collectErrors = page => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  return errors
}

const copyUmdFiles = consumerDir =>
  fs.cpSync(
    path.join(consumerDir, 'node_modules/@clera/ui/umd'),
    path.join(consumerDir, 'dist/umd'),
    { recursive: true }
  )

const checkUmdPage = async (page, url) => {
  const errors = collectErrors(page)
  await page.goto(`${url}/umd.html`)
  await page
    .waitForFunction(() => window.exportedNames, null, {
      timeout: RENDER_TIMEOUT,
    })
    .catch(() => {
      throw new Error(`The umd file did not load.\n${errors.join('\n')}`)
    })

  const names = await page.evaluate(() => window.exportedNames)
  assert.deepEqual(names.umd, names.module, 'The umd file exports differ')
}

const checkAppPage = async (page, url) => {
  const errors = collectErrors(page)
  await page.goto(url)

  const button = page.getByRole('button', { name: 'Open dialog' })
  await button.waitFor({ timeout: RENDER_TIMEOUT }).catch(() => {
    throw new Error(`The app did not render.\n${errors.join('\n')}`)
  })
  const background = await button.evaluate(
    element => getComputedStyle(element).backgroundColor
  )
  assert.notEqual(background, TRANSPARENT, 'The button has no styles')

  await button.click()
  await page.getByRole('dialog', { name: 'Packed dialog' }).waitFor()
  assert.deepEqual(errors, [], 'The page logged errors')
}

await withConsumer(prepare, async consumerDir => {
  run('pnpm', ['build'], consumerDir)
  copyUmdFiles(consumerDir)
  const server = await serve(path.join(consumerDir, 'dist'))
  const browser = await chromium.launch({ channel: browserChannel })
  try {
    await checkAppPage(await browser.newPage(), server.url)
    console.log('Vite: builds, renders with styles and opens a dialog')
    await checkUmdPage(await browser.newPage(), server.url)
    console.log('umd: loads in the browser with the same exports')
  } finally {
    await browser.close()
    server.close()
  }
})
