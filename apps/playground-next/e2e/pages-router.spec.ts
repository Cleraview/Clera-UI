import { expect, test } from './fixtures'

test.describe('Pages Router', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/legacy')
    await expect(
      page.getByRole('heading', { name: 'Pages Router' })
    ).toBeVisible()
  })

  test('shows the bar on a slow link and hides it after the page loads', async ({
    page,
    bar,
  }) => {
    await page.getByRole('link', { name: 'Legacy slow page' }).click()
    await expect(bar).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'Legacy slow page' })
    ).toBeVisible()
    await expect(bar).toHaveCount(0)
  })

  test('starts from router.push through withNavigationProgress', async ({
    page,
    bar,
  }) => {
    await page.getByRole('button', { name: 'Push legacy slow page' }).click()
    await expect(bar).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'Legacy slow page' })
    ).toBeVisible()
    await expect(bar).toHaveCount(0)
  })
})
