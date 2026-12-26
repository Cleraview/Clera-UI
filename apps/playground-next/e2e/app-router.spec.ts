import { expect, test, watchBar } from './fixtures'

test.describe('App Router', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Home' })).toBeVisible()
  })

  test('shows the bar on a slow link and hides it after the page loads', async ({
    page,
    bar,
  }) => {
    await page.getByRole('link', { name: 'Slow page', exact: true }).click()
    await expect(bar).toBeVisible()
    await expect(
      bar.getByRole('progressbar', { name: 'Loading page' })
    ).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Slow page' })).toBeVisible()
    await expect(bar).toHaveCount(0)
    await expect(page).toHaveURL('/slow')
  })

  test('shows the bar when only the search params change', async ({
    page,
    bar,
  }) => {
    await page.getByRole('link', { name: 'Slow page', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Slow page' })).toBeVisible()
    await expect(bar).toHaveCount(0)
    await page.getByRole('link', { name: 'Slow page tab 2' }).click()
    await expect(bar).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'Slow page tab 2' })
    ).toBeVisible()
    await expect(bar).toHaveCount(0)
  })

  test('never flashes the bar on a fast page', async ({ page, bar }) => {
    await page.getByRole('link', { name: 'Fast page' }).click()
    await expect(page.getByRole('heading', { name: 'Fast page' })).toBeVisible()
    await page.getByRole('link', { name: 'Home' }).click()
    await expect(page.getByRole('heading', { name: 'Home' })).toBeVisible()
    await page.waitForLoadState('networkidle')
    await expect(bar).toHaveCount(0)
    const watcher = await watchBar(page)
    await page.getByRole('link', { name: 'Fast page' }).click()
    await expect(page.getByRole('heading', { name: 'Fast page' })).toBeVisible()
    await page.waitForTimeout(400)
    expect(await watcher.seen()).toBe(false)
  })

  test('ignores hash links and links to the current page', async ({ page }) => {
    const watcher = await watchBar(page)
    await page.getByRole('link', { name: 'Hash link' }).click()
    await page.getByRole('link', { name: 'Same page link' }).click()
    await page.waitForTimeout(400)
    expect(await watcher.seen()).toBe(false)
  })

  test('ignores links that open a new tab', async ({ page, context }) => {
    const watcher = await watchBar(page)
    const popup = context.waitForEvent('page')
    await page.getByRole('link', { name: 'New tab link' }).click()
    await (await popup).close()
    await page.waitForTimeout(400)
    expect(await watcher.seen()).toBe(false)
  })

  test('ignores modifier clicks', async ({ page, context }) => {
    const watcher = await watchBar(page)
    const popup = context.waitForEvent('page')
    await page
      .getByRole('link', { name: 'Slow page', exact: true })
      .click({ modifiers: ['ControlOrMeta'] })
    await (await popup).close()
    await page.waitForTimeout(400)
    expect(await watcher.seen()).toBe(false)
  })

  test('starts from router.push through withNavigationProgress', async ({
    page,
    bar,
  }) => {
    await page.getByRole('link', { name: 'Push' }).click()
    await expect(page.getByRole('heading', { name: 'Push' })).toBeVisible()
    await expect(bar).toHaveCount(0)
    await page.getByRole('button', { name: 'Go to slow page' }).click()
    await expect(bar).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Slow page' })).toBeVisible()
    await expect(bar).toHaveCount(0)
  })

  test('gives up when a clicked link never changes the url', async ({
    page,
    bar,
  }) => {
    await page.getByRole('link', { name: 'Stuck' }).click()
    await expect(page.getByRole('heading', { name: 'Stuck' })).toBeVisible()
    await expect(bar).toHaveCount(0)
    await page.getByRole('link', { name: 'Cancelled link' }).click()
    await expect(bar).toBeVisible()
    await expect(bar).toHaveCount(0, { timeout: 5000 })
    await expect(page).toHaveURL('/stuck')
  })

  test('does not leave the bar stuck after going back', async ({
    page,
    bar,
  }) => {
    await page.getByRole('link', { name: 'Slow page', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Slow page' })).toBeVisible()
    await page.goBack()
    await expect(page.getByRole('heading', { name: 'Home' })).toBeVisible()
    await page.waitForTimeout(800)
    await expect(bar).toHaveCount(0)
  })
})
