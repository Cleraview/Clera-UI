import { act, render, screen } from '@testing-library/react'
import { SectionIndicator } from '../SectionIndicator'
import { indicatorGeometry, readProgress } from '../_utils/geometry'

const setReducedMotion = (reduced: boolean) => {
  window.matchMedia = jest.fn((query: string) => ({
    matches: reduced && query.includes('reduce'),
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  })) as unknown as typeof window.matchMedia
}

const originalMatchMedia = window.matchMedia
const originalFrame = window.requestAnimationFrame

const placeSections = (tops: number[]) => {
  tops.forEach((top, index) => {
    const el = document.getElementById(`s${index}`)
    if (el) el.getBoundingClientRect = () => ({ top }) as DOMRect
  })
}

const Page: React.FC<{ reduced?: boolean }> = () => (
  <>
    <section id="s0">One</section>
    <section id="s1">Two</section>
    <section id="s2">Three</section>
    <SectionIndicator
      sections={[
        { target: 's0', color: 'blue' },
        { target: 's1', color: 'green' },
        { target: 's2' },
      ]}
    />
  </>
)

const mark = () => screen.getByTestId('section-indicator-mark')

beforeEach(() => {
  setReducedMotion(false)
  window.innerHeight = 1000
  window.requestAnimationFrame = (callback: FrameRequestCallback) => {
    callback(0)
    return 1
  }
})

afterEach(() => {
  window.matchMedia = originalMatchMedia
  window.requestAnimationFrame = originalFrame
})

const scrollTo = (tops: number[]) => {
  placeSections(tops)
  act(() => {
    window.dispatchEvent(new Event('scroll'))
  })
}

describe('components/SectionIndicator', () => {
  it('draws one dot per section and hides itself from assistive tech', () => {
    render(<Page />)
    const root = screen.getByTestId('section-indicator')
    expect(root).toHaveAttribute('aria-hidden', 'true')
    expect(root.querySelectorAll('span.size-3')).toHaveLength(3)
  })

  it('marks the section that crossed the middle line with its color', () => {
    render(<Page />)
    scrollTo([-1200, 100, 1600])
    expect(mark()).toHaveStyle({ top: '36px', height: '12px' })
    expect(mark().style.getPropertyValue('--section-indicator-color')).toBe(
      'var(--background-color-ds-green-bold)'
    )
  })

  it('stretches toward the next dot while the next section arrives', () => {
    render(<Page />)
    scrollTo([-800, 400, 2000])
    const midway = 500 + 350 * 0.5
    scrollTo([-1200, -300, midway])
    expect(mark()).toHaveStyle({ top: '36px', height: '48px' })
  })

  it('falls back to the palette when a section has no color', () => {
    render(<Page />)
    scrollTo([-3000, -2000, 0])
    expect(mark().style.getPropertyValue('--section-indicator-color')).toBe(
      'var(--background-color-ds-orange-bold)'
    )
  })

  it('jumps between dots without stretching for reduced motion', () => {
    setReducedMotion(true)
    render(<Page />)
    scrollTo([-1200, -300, 500 + 350 * 0.25])
    expect(mark()).toHaveStyle({ top: '72px', height: '12px' })
  })
})

describe('components/SectionIndicator geometry', () => {
  it('reads the active section and how far the next one has come', () => {
    expect(readProgress([-500, 200, 900], 500, 300)).toEqual({
      index: 1,
      progress: 0,
    })
    expect(readProgress([-500, 200, 650], 500, 300)).toEqual({
      index: 1,
      progress: 0.5,
    })
    expect(readProgress([600, 1200], 500, 300)).toEqual({
      index: 0,
      progress: 0,
    })
  })

  it('grows down to the next dot, then pulls the top along', () => {
    expect(indicatorGeometry({ index: 0, progress: 0 }, 36, 12)).toEqual({
      top: 0,
      height: 12,
      index: 0,
    })
    expect(indicatorGeometry({ index: 0, progress: 0.5 }, 36, 12)).toEqual({
      top: 0,
      height: 48,
      index: 0,
    })
    expect(indicatorGeometry({ index: 0, progress: 0.75 }, 36, 12)).toEqual({
      top: 18,
      height: 30,
      index: 1,
    })
    expect(indicatorGeometry({ index: 0, progress: 1 }, 36, 12)).toEqual({
      top: 36,
      height: 12,
      index: 1,
    })
  })
})
