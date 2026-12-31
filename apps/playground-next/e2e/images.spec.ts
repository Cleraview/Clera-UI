import { expect, test } from './fixtures'

const IMAGES = [
  { name: 'fill', width: 400, height: 400, fit: 'cover' },
  { name: 'sized', width: 400, height: 400, fit: 'cover' },
  { name: 'contain', width: 400, height: 400, fit: 'contain' },
  { name: 'custom', width: 400, height: 171, fit: 'contain' },
  { name: 'circle', width: 400, height: 400, fit: 'cover' },
]

test.describe('AspectRatio with next/image', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/images')
  })

  for (const { name, width, height, fit } of IMAGES) {
    test(`the ${name} image loads and fills the box`, async ({ page }) => {
      const box = page.getByTestId(name)
      const image = box.getByRole('img')
      await image.scrollIntoViewIfNeeded()
      await expect
        .poll(() =>
          image.evaluate(element => (element as HTMLImageElement).naturalWidth)
        )
        .toBeGreaterThan(0)
      const boxRect = await box.boundingBox()
      expect(Math.round(boxRect?.width ?? 0)).toBe(width)
      expect(Math.round(boxRect?.height ?? 0)).toBe(height)
      expect(await image.boundingBox()).toEqual(boxRect)
      await expect(image).toHaveCSS('object-fit', fit)
    })
  }

  test('a circle clips the image', async ({ page }) => {
    const circle = page.getByTestId('circle')
    await expect(circle).toHaveCSS('overflow', 'hidden')
    const radius = await circle.evaluate(element =>
      parseFloat(getComputedStyle(element).borderTopLeftRadius)
    )
    expect(radius).toBeGreaterThanOrEqual(200)
  })
})
