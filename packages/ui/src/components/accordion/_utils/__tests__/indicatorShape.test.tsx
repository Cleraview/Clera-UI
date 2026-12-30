import {
  contentIndent,
  indicatorTurnFor,
  isIndicatorRender,
  isIndicatorShape,
  negateLength,
  resolveIconAlign,
} from '@/components/accordion/_utils'

describe('indicatorTurnFor', () => {
  it('turns a plus into a cross wherever it sits', () => {
    expect(indicatorTurnFor('plus', 'start')).toBe('plus')
    expect(indicatorTurnFor('plus', 'end')).toBe('plus')
  })

  it('points a start chevron right and an end chevron down', () => {
    expect(indicatorTurnFor('chevron', 'start')).toBe('right')
    expect(indicatorTurnFor('chevron', 'end')).toBe('down')
  })

  it('turns a custom node like the chevron', () => {
    const node = <svg />
    expect(indicatorTurnFor(node, 'start')).toBe('right')
    expect(indicatorTurnFor(node, 'end')).toBe('down')
  })

  it('does not turn a render function', () => {
    expect(indicatorTurnFor(() => null, 'end')).toBeNull()
  })
})

describe('indicator kinds', () => {
  it('tells built in shapes apart from custom nodes', () => {
    expect(isIndicatorShape('chevron')).toBe(true)
    expect(isIndicatorShape('plus')).toBe(true)
    expect(isIndicatorShape(<svg />)).toBe(false)
  })

  it('spots a render function', () => {
    expect(isIndicatorRender(() => null)).toBe(true)
    expect(isIndicatorRender(<svg />)).toBe(false)
  })
})

describe('contentIndent', () => {
  it('adds no indent without leading parts', () => {
    expect(contentIndent('md', 0)).toBeUndefined()
  })

  it('indents by each leading part and its gap', () => {
    expect(contentIndent('md', 2)).toBe(
      'calc(2 * (1.25rem + var(--spacing-space-sm)))'
    )
    expect(contentIndent('lg', 1)).toBe(
      'calc(1 * (1.25rem + var(--spacing-space-md)))'
    )
  })
})

describe('resolveIconAlign', () => {
  it('aligns to the title line when there is a description', () => {
    expect(resolveIconAlign(undefined, true)).toBe('start')
  })

  it('centers when there is only a title', () => {
    expect(resolveIconAlign(undefined, false)).toBe('center')
  })

  it('keeps the alignment you pass', () => {
    expect(resolveIconAlign('center', true)).toBe('center')
    expect(resolveIconAlign('start', false)).toBe('start')
  })
})

describe('negateLength', () => {
  it('flips a length to pull the title back over the indent', () => {
    expect(negateLength('1rem')).toBe('calc(-1 * 1rem)')
  })

  it('leaves no length alone', () => {
    expect(negateLength(undefined)).toBeUndefined()
  })
})
