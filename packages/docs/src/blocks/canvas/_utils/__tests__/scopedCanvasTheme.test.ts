import { scopedCanvasTheme } from '@/blocks/canvas/_utils/scopedCanvasTheme'

const mockPrefersDark = (matches: boolean) => {
  window.matchMedia = jest.fn().mockReturnValue({ matches }) as never
}

describe('blocks/canvas/scopedCanvasTheme', () => {
  it('follows the page when no theme is picked', () => {
    expect(scopedCanvasTheme(undefined)).toBeUndefined()
  })

  it('scopes a picked light or dark theme', () => {
    expect(scopedCanvasTheme('light')).toBe('light')
    expect(scopedCanvasTheme('dark')).toBe('dark')
  })

  it('reads the system setting for system', () => {
    mockPrefersDark(true)
    expect(scopedCanvasTheme('system')).toBe('dark')
    mockPrefersDark(false)
    expect(scopedCanvasTheme('system')).toBe('light')
  })
})
