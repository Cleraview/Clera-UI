/**
 * @jest-environment node
 */
import { compileClassStyles } from '../compileClassStyles'

describe('compileClassStyles', () => {
  it('builds css for classes the app never used', async () => {
    const css = await compileClassStyles([
      'bg-lime-300',
      'hover:bg-blue-600',
      'dark:text-ds-subtle',
      'w-[37px]',
    ])
    expect(css).toContain('.bg-lime-300')
    expect(css).toContain('.hover\\:bg-blue-600')
    expect(css).toContain('.dark\\:text-ds-subtle')
    expect(css).toContain('width: 37px')
  })

  it('returns an empty sheet without classes', async () => {
    await expect(compileClassStyles([])).resolves.toBe('')
  })
})
