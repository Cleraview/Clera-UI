import { fireEvent, render } from '@testing-library/react'
import { useScrollThroughLock } from '../useScrollThroughLock'

const LIST_ID = 'class-list'

const List = ({ isOpen = true }: { isOpen?: boolean }) => {
  useScrollThroughLock(LIST_ID, isOpen)
  return (
    <ul id={LIST_ID}>
      <li>bg-red-500</li>
    </ul>
  )
}

const blockScrolling = (event: Event) => event.preventDefault()

const renderList = (isOpen?: boolean) => {
  render(<List isOpen={isOpen} />)
  const list = document.getElementById(LIST_ID) as HTMLElement
  const option = list.querySelector('li') as HTMLElement
  let scrollTop = 0
  Object.defineProperty(list, 'scrollTop', {
    configurable: true,
    get: () => scrollTop,
    set: (value: number) => {
      scrollTop = value
    },
  })
  return { list, option }
}

describe('useScrollThroughLock', () => {
  afterEach(() => {
    document.removeEventListener('wheel', blockScrolling)
    document.removeEventListener('touchmove', blockScrolling)
  })

  it('scrolls the list when a scroll lock blocks the wheel', () => {
    document.addEventListener('wheel', blockScrolling)
    const { list, option } = renderList()
    fireEvent.wheel(option, { deltaY: 120 })
    expect(list.scrollTop).toBe(120)
  })

  it('leaves the wheel to the browser when nothing blocks it', () => {
    const { list, option } = renderList()
    fireEvent.wheel(option, { deltaY: 120 })
    expect(list.scrollTop).toBe(0)
  })

  it('turns line based wheel steps into pixels', () => {
    document.addEventListener('wheel', blockScrolling)
    const { list, option } = renderList()
    fireEvent.wheel(option, { deltaY: 3, deltaMode: 1 })
    expect(list.scrollTop).toBe(48)
  })

  it('follows a blocked touch drag', () => {
    document.addEventListener('touchmove', blockScrolling)
    const { list, option } = renderList()
    fireEvent.touchStart(option, { touches: [{ clientY: 300 }] })
    fireEvent.touchMove(option, { touches: [{ clientY: 220 }] })
    expect(list.scrollTop).toBe(80)
  })

  it('does nothing while the list is closed', () => {
    document.addEventListener('wheel', blockScrolling)
    const { list, option } = renderList(false)
    fireEvent.wheel(option, { deltaY: 120 })
    expect(list.scrollTop).toBe(0)
  })
})
