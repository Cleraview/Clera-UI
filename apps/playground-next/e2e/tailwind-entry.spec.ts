import type { Page } from '@playwright/test'
import { expect, test } from './fixtures'

const countRules = (page: Page, selector: string) =>
  page.evaluate(wantedSelector => {
    const countIn = (rules: CSSRuleList): number =>
      Array.from(rules).reduce((total, rule) => {
        if (rule instanceof CSSStyleRule)
          return total + Number(rule.selectorText === wantedSelector)
        return rule instanceof CSSGroupingRule
          ? total + countIn(rule.cssRules)
          : total
      }, 0)
    return Array.from(document.styleSheets).reduce(
      (total, sheet) => total + countIn(sheet.cssRules),
      0
    )
  }, selector)

test.describe('Tailwind entry', () => {
  test.skip(
    !process.env.CLERA_UI_PACKED,
    'tailwind.css exists only in the built package'
  )

  test.beforeEach(async ({ page }) => {
    await page.goto('/tailwind')
  })

  test('writes each shared class once', async ({ page }) => {
    expect(await countRules(page, '.p-2')).toBe(1)
    expect(await countRules(page, '.flex')).toBe(1)
  })

  test('keeps responsive classes and tokens working in the app', async ({
    page,
  }) => {
    const box = page.getByTestId('responsive')
    await expect(box).toHaveCSS('padding-top', '16px')
    await expect(box).toHaveCSS('font-size', '14px')
    await expect(box).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  })

  test('styles our components and lets the app override them', async ({
    page,
  }) => {
    const button = page.getByRole('button', { name: 'Save' })
    await expect(button).toHaveCSS('padding-left', '28px')
    await expect(button).toHaveCSS('cursor', 'pointer')
    await expect(button).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  })
})
