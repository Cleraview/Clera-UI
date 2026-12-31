import { act, render, screen } from '@testing-library/react'
import { ScrollSpy } from '@/components/scroll-spy'
import { axe } from '@test-utils/axe'

const ITEMS = [
  { id: 'one', label: 'One', children: [{ id: 'two', label: 'Two' }] },
  { id: 'three', label: 'Three' },
]

describe('components/ScrollSpy accessibility', () => {
  it.each([
    ['a label', {}],
    ['a visible title', { title: 'Contents' }],
    ['the plain variant', { variant: 'plain' as const }],
    ['the pill variant', { variant: 'pill' as const }],
    ['the progress variant', { variant: 'progress' as const }],
    ['the dots variant', { variant: 'dots' as const, title: 'Contents' }],
    ['the bar variant', { variant: 'bar' as const, title: 'Contents' }],
    ['the ticks variant', { variant: 'ticks' as const, title: 'Contents' }],
  ])('has no violations with %s', async (_name, props) => {
    const { container } = render(
      <main>
        <ScrollSpy items={ITEMS} {...props} />
        <h1>Guide</h1>
        <h2 id="one">One</h2>
        <h3 id="two">Two</h3>
        <h2 id="three">Three</h2>
      </main>
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with the ticks open', async () => {
    const { container } = render(
      <main>
        <ScrollSpy items={ITEMS} variant="ticks" />
        <h2 id="one">One</h2>
      </main>
    )
    act(() => screen.getByRole('link', { name: 'One' }).focus())
    expect(screen.getByRole('navigation')).toHaveAttribute('data-open')
    expect(await axe(container)).toHaveNoViolations()
  })
})
