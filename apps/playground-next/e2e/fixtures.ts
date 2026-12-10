import { expect, test as base, type Page } from '@playwright/test'

const BAR = '[data-testid="navigation-progress"]'

declare global {
  interface Window {
    __barSeen?: boolean
  }
}

export const watchBar = async (page: Page) => {
  await page.evaluate(selector => {
    window.__barSeen = Boolean(document.querySelector(selector))
    new MutationObserver(() => {
      if (document.querySelector(selector)) window.__barSeen = true
    }).observe(document.body, { childList: true, subtree: true })
  }, BAR)
  return {
    seen: () => page.evaluate(() => Boolean(window.__barSeen)),
  }
}

export const test = base.extend<{ bar: ReturnType<Page['locator']> }>({
  bar: async ({ page }, use) => {
    await use(page.locator(BAR))
  },
})

export { expect }
