import {
  resolveOrientation,
  resolveTooltipSide,
} from '@/components/toolbar/_utils/toolbarLayout'

describe('components/toolbar/_utils/toolbarLayout', () => {
  it('keeps the given orientation for inline and edge placements', () => {
    expect(resolveOrientation('inline')).toBe('horizontal')
    expect(resolveOrientation('inline', 'vertical')).toBe('vertical')
    expect(resolveOrientation('bottom-center', 'vertical')).toBe('vertical')
  })

  it('turns side placements vertical', () => {
    expect(resolveOrientation('left', 'horizontal')).toBe('vertical')
    expect(resolveOrientation('right')).toBe('vertical')
  })

  it('opens tooltips away from the edge the toolbar sits on', () => {
    expect(resolveTooltipSide('left', 'vertical')).toBe('right')
    expect(resolveTooltipSide('right', 'vertical')).toBe('left')
    expect(resolveTooltipSide('top-end', 'horizontal')).toBe('bottom')
    expect(resolveTooltipSide('bottom-center', 'horizontal')).toBe('top')
    expect(resolveTooltipSide('inline', 'horizontal')).toBe('top')
    expect(resolveTooltipSide('inline', 'vertical')).toBe('right')
  })
})
