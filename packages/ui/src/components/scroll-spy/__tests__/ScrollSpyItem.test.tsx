import { createRef } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { Button } from '@/components/button'
import { ScrollSpy } from '@/components/scroll-spy'
import { axe } from '@test-utils/axe'
import type { ScrollSpyWithChildrenProps } from '@/components/scroll-spy'

const TOPS: Record<string, number> = { one: 0, two: 400, three: 800 }

const Page = ({
  targets = ['one', 'two', 'three'],
  ...props
}: Partial<ScrollSpyWithChildrenProps> & { targets?: string[] }) => (
  <main>
    <ScrollSpy {...props}>
      {targets.map(target => (
        <ScrollSpy.Item key={target} target={target} asChild>
          <Button variant="outlineSecondary">{target}</Button>
        </ScrollSpy.Item>
      ))}
    </ScrollSpy>
    {Object.keys(TOPS).map(id => (
      <h2 key={id} id={id}>
        {id}
      </h2>
    ))}
  </main>
)

const link = (name: string) => screen.getByRole('link', { name })

beforeEach(() => {
  window.scrollTo = jest.fn() as never
  jest
    .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
    .mockImplementation(function (this: HTMLElement) {
      return { top: TOPS[this.id] ?? 0, height: 20 } as DOMRect
    })
})

afterEach(() => jest.restoreAllMocks())

describe('components/ScrollSpy.Item', () => {
  it('turns buttons into real links and marks the current one', () => {
    render(<Page />)
    expect(link('two')).toHaveAttribute('href', '#two')
    expect(link('one')).toHaveAttribute('aria-current', 'location')
    expect(link('two')).not.toHaveAttribute('aria-current')
  })

  it('goes to the section on click', () => {
    const onActiveChange = jest.fn()
    render(<Page onActiveChange={onActiveChange} />)
    fireEvent.click(link('three'))
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 800,
      behavior: 'smooth',
    })
    expect(link('three')).toHaveAttribute('aria-current', 'location')
    expect(onActiveChange).toHaveBeenLastCalledWith('three')
  })

  it('follows items that are added and removed', () => {
    const { rerender } = render(<Page targets={['two']} />)
    expect(link('two')).toHaveAttribute('aria-current', 'location')
    rerender(<Page targets={['one', 'two']} />)
    expect(link('one')).toHaveAttribute('aria-current', 'location')
    rerender(<Page targets={['three']} />)
    expect(link('three')).toHaveAttribute('aria-current', 'location')
  })

  it('lets a click handler stop the scroll', () => {
    render(
      <>
        <ScrollSpy>
          <ScrollSpy.Item
            target="one"
            onClick={event => event.preventDefault()}
          >
            One
          </ScrollSpy.Item>
        </ScrollSpy>
        <h2 id="one">One</h2>
      </>
    )
    fireEvent.click(link('One'))
    expect(window.scrollTo).not.toHaveBeenCalled()
  })

  it('uses the built-in link without asChild and lets classes win', () => {
    const ref = createRef<HTMLAnchorElement>()
    render(
      <ScrollSpy classNames={{ link: 'py-2' }}>
        <ScrollSpy.Item ref={ref} target="one" className="rounded-none">
          One
        </ScrollSpy.Item>
      </ScrollSpy>
    )
    expect(ref.current).toBe(link('One'))
    expect(link('One')).toHaveClass('py-2', 'rounded-none', 'font-medium')
    expect(link('One')).not.toHaveClass('py-1')
    expect(link('One')).not.toHaveClass('rounded-sm')
  })

  it('starts plain and shows a marker when a variant asks for it', () => {
    const { container, unmount } = render(<Page />)
    expect(container.querySelector('[data-slot=indicator]')).toBeNull()
    unmount()
    render(<Page variant="pill" />)
    expect(document.querySelector('[data-slot=indicator]')).not.toBeNull()
  })

  it('needs a ScrollSpy around it', () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined)
    expect(() =>
      render(<ScrollSpy.Item target="one">One</ScrollSpy.Item>)
    ).toThrow('ScrollSpy.Item must be used inside ScrollSpy')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Page title="Sections" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
