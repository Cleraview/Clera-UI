import { announce, prepareAnnouncer } from '@/utils/announce'

const region = () =>
  document.querySelectorAll<HTMLElement>('[data-clera-announcer]')

describe('announce', () => {
  beforeEach(() => jest.useFakeTimers())
  afterEach(() => jest.useRealTimers())

  it('creates one polite status region and reuses it', () => {
    prepareAnnouncer()
    prepareAnnouncer()
    expect(region()).toHaveLength(1)
    expect(region()[0]).toHaveAttribute('role', 'status')
    expect(region()[0]).toHaveAttribute('aria-live', 'polite')
  })

  it('replaces the message so repeats are announced again', () => {
    announce('Copied')
    const first = region()[0].firstElementChild
    announce('Copied')
    expect(region()[0].children).toHaveLength(1)
    expect(region()[0].firstElementChild).not.toBe(first)
    expect(region()[0]).toHaveTextContent('Copied')
  })

  it('clears the message after a while', () => {
    announce('Saved')
    jest.advanceTimersByTime(7000)
    expect(region()[0]).toBeEmptyDOMElement()
  })

  it('ignores empty messages', () => {
    announce('Kept')
    announce('')
    expect(region()[0]).toHaveTextContent('Kept')
  })

  it('recreates the region after it was removed', () => {
    region()[0].remove()
    announce('Back')
    expect(region()).toHaveLength(1)
    expect(region()[0]).toHaveTextContent('Back')
  })
})
