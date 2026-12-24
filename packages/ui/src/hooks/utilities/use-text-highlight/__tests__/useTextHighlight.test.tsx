import { fireEvent, render } from '@testing-library/react'
import { useRef } from 'react'
import {
  findTextRanges,
  supportsTextHighlight,
  useTextHighlight,
  type UseTextHighlightOptions,
} from '@/hooks/utilities/use-text-highlight'

class FakeHighlight {
  ranges: Range[]
  constructor(...ranges: Range[]) {
    this.ranges = ranges
  }
}

const registry = new Map<string, FakeHighlight>()

const installHighlightApi = () => {
  Object.assign(globalThis, { Highlight: FakeHighlight })
  Object.defineProperty(
    globalThis.CSS ?? Object.assign(globalThis, { CSS: {} }).CSS,
    'highlights',
    {
      value: registry,
      configurable: true,
    }
  )
}

const removeHighlightApi = () => {
  delete (globalThis as { Highlight?: unknown }).Highlight
  if (globalThis.CSS)
    delete (globalThis.CSS as { highlights?: unknown }).highlights
}

const Article: React.FC<{
  terms: string[]
  options?: UseTextHighlightOptions
}> = ({ terms, options }) => {
  const ref = useRef<HTMLDivElement>(null)
  useTextHighlight(ref, terms, options)
  return (
    <div ref={ref}>
      <h2>Button sizes</h2>
      <p>Pick a size that matches the buttons around it.</p>
      <script>{'const button = 1'}</script>
    </div>
  )
}

const marked = (name = 'search-match') =>
  (registry.get(name)?.ranges ?? []).map(range => range.toString())

describe('hooks/useTextHighlight', () => {
  beforeEach(() => {
    registry.clear()
    installHighlightApi()
  })

  afterAll(removeHighlightApi)

  it('highlights whole words that start with a term', () => {
    render(<Article terms={['button', 'size']} />)
    expect(marked()).toEqual(['Button', 'sizes', 'size', 'buttons'])
  })

  it('skips script and style text', () => {
    render(<Article terms={['const']} />)
    expect(marked()).toEqual([])
  })

  it('clears on the next pointer or key press', () => {
    render(<Article terms={['button']} />)
    expect(registry.has('search-match')).toBe(true)
    fireEvent.keyDown(window, { key: 'ArrowDown' })
    expect(registry.has('search-match')).toBe(false)
  })

  it('keeps the highlight when clearOnInteraction is off', () => {
    render(
      <Article terms={['button']} options={{ clearOnInteraction: false }} />
    )
    fireEvent.pointerDown(window)
    expect(registry.has('search-match')).toBe(true)
  })

  it('uses a custom highlight name and clears it on unmount', () => {
    const { unmount } = render(
      <Article terms={['size']} options={{ name: 'docs-find' }} />
    )
    expect(marked('docs-find')).toEqual(['sizes', 'size'])
    unmount()
    expect(registry.has('docs-find')).toBe(false)
  })

  it('does nothing when disabled or without terms', () => {
    render(<Article terms={['button']} options={{ enabled: false }} />)
    render(<Article terms={[]} />)
    expect(registry.size).toBe(0)
  })

  it('does nothing in browsers without the highlight API', () => {
    removeHighlightApi()
    expect(supportsTextHighlight()).toBe(false)
    expect(() => render(<Article terms={['button']} />)).not.toThrow()
    installHighlightApi()
  })

  it('finds ranges across text nodes', () => {
    const root = document.createElement('div')
    root.innerHTML = '<p>Sizes</p><p>and <b>size</b> scale</p>'
    expect(
      findTextRanges(root, ['size']).map(range => range.toString())
    ).toEqual(['Sizes', 'size'])
    expect(findTextRanges(root, [])).toEqual([])
  })
})
