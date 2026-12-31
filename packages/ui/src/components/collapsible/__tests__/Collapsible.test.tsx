import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Collapsible } from '@/components/collapsible'

const trigger = () => screen.getByRole('button', { name: /Advanced settings/ })
const panel = () =>
  document.getElementById(trigger().getAttribute('aria-controls') ?? '')

describe('components/Collapsible', () => {
  it('starts closed and opens on click', async () => {
    render(<Collapsible title="Advanced settings">Proxy settings</Collapsible>)
    expect(trigger()).toHaveAttribute('aria-expanded', 'false')
    expect(panel()).toHaveAttribute('inert')

    await userEvent.click(trigger())

    expect(trigger()).toHaveAttribute('aria-expanded', 'true')
    expect(panel()).not.toHaveAttribute('inert')
    expect(panel()).toHaveTextContent('Proxy settings')
  })

  it('starts open with defaultOpen', () => {
    render(
      <Collapsible title="Advanced settings" defaultOpen>
        Proxy settings
      </Collapsible>
    )
    expect(trigger()).toHaveAttribute('aria-expanded', 'true')
  })

  it('reports changes and follows the open prop', async () => {
    const onOpenChange = jest.fn()
    render(
      <Collapsible
        title="Advanced settings"
        open={false}
        onOpenChange={onOpenChange}
      >
        Proxy settings
      </Collapsible>
    )
    await userEvent.click(trigger())
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(trigger()).toHaveAttribute('aria-expanded', 'false')
  })

  it('names its panel region after the trigger', () => {
    render(<Collapsible title="Advanced settings">Proxy settings</Collapsible>)
    expect(panel()).toHaveAttribute('role', 'region')
    expect(panel()).toHaveAttribute('aria-labelledby', trigger().id)
  })

  it('wraps the trigger in the heading level you pass', () => {
    render(
      <Collapsible title="Advanced settings" headingLevel={4}>
        Proxy settings
      </Collapsible>
    )
    expect(screen.getByRole('heading', { level: 4 })).toContainElement(
      trigger()
    )
  })

  it('does not open when disabled', async () => {
    render(
      <Collapsible title="Advanced settings" disabled>
        Proxy settings
      </Collapsible>
    )
    expect(trigger()).toBeDisabled()
    await userEvent.click(trigger())
    expect(trigger()).toHaveAttribute('aria-expanded', 'false')
  })

  it('renders the action next to the trigger', () => {
    render(
      <Collapsible title="Advanced settings" action={<button>Reset</button>}>
        Proxy settings
      </Collapsible>
    )
    expect(trigger()).not.toContainElement(
      screen.getByRole('button', { name: 'Reset' })
    )
  })

  it('draws a box only for the outline variant', () => {
    const { container, rerender } = render(
      <Collapsible title="Advanced settings">Proxy settings</Collapsible>
    )
    expect(container.firstChild).not.toHaveClass('border')
    rerender(
      <Collapsible title="Advanced settings" variant="outline" rounded="sm">
        Proxy settings
      </Collapsible>
    )
    expect(container.firstChild).toHaveClass('border', 'rounded-sm')
    expect(container.querySelector('[data-slot="header"]')).toHaveClass(
      'px-space-md'
    )
  })

  it('fills the box and raises it when open for filled', async () => {
    const { container } = render(
      <Collapsible title="Advanced settings" variant="filled">
        Proxy settings
      </Collapsible>
    )
    expect(container.firstChild).toHaveClass('bg-ds-elevation-surface-sunken')
    await userEvent.click(trigger())
    expect(container.firstChild).toHaveAttribute('data-state', 'open')
  })

  it('forwards the ref, attributes and classNames', () => {
    const ref = createRef<HTMLDivElement>()
    const { container } = render(
      <Collapsible
        ref={ref}
        id="advanced"
        title="Advanced settings"
        classNames={{ trigger: 'custom-trigger', content: 'custom-content' }}
      >
        Proxy settings
      </Collapsible>
    )
    expect(ref.current).toHaveAttribute('id', 'advanced')
    expect(trigger()).toHaveClass('custom-trigger')
    expect(
      container.querySelector('[data-slot="content"] .custom-content')
    ).toHaveTextContent('Proxy settings')
  })

  it('swaps a render function indicator when it opens', async () => {
    render(
      <Collapsible
        title="Advanced settings"
        indicator={({ isOpen }) => (
          <span data-testid="sign">{isOpen ? 'minus' : 'plus'}</span>
        )}
      >
        Proxy settings
      </Collapsible>
    )
    expect(screen.getByTestId('sign')).toHaveTextContent('plus')
    await userEvent.click(trigger())
    expect(screen.getByTestId('sign')).toHaveTextContent('minus')
  })

  it('turns a custom indicator node when it opens', async () => {
    const { container } = render(
      <Collapsible title="Advanced settings" indicator={<svg />}>
        Proxy settings
      </Collapsible>
    )
    await userEvent.click(trigger())
    expect(container.querySelector('[data-slot="indicator"]')).toHaveClass(
      'rotate-180'
    )
  })

  it('keeps the title close to the content when the header has no fill', () => {
    const { container } = render(
      <Collapsible title="Advanced settings" defaultOpen>
        Proxy settings
      </Collapsible>
    )
    expect(container.querySelector('[data-slot="header"]')).toHaveClass(
      'py-space-sm'
    )
    const body = container.querySelector('[data-slot="content"] > div > div')
    expect(body).toHaveClass('pb-space-sm')
    expect(body?.className).not.toMatch(/\bpt-/)
  })

  it('keeps the roomier spacing when the header has a hover fill', () => {
    const { container } = render(
      <Collapsible title="Advanced settings" variant="outline" defaultOpen>
        Proxy settings
      </Collapsible>
    )
    expect(container.querySelector('[data-slot="header"]')).toHaveClass(
      'py-space-md'
    )
    expect(
      container.querySelector('[data-slot="content"] > div > div')
    ).toHaveClass('pt-space-sm', 'pb-space-md')
  })

  it.each(['outline', 'filled', 'ghost'] as const)(
    'has no hover styles in %s with hoverEffect false',
    variant => {
      const { container, rerender } = render(
        <Collapsible title="Advanced settings" variant={variant}>
          Proxy settings
        </Collapsible>
      )
      const header = container.querySelector('[data-slot="header"]')
      expect(header?.className).toContain(':hover')
      rerender(
        <Collapsible
          title="Advanced settings"
          variant={variant}
          hoverEffect={false}
        >
          Proxy settings
        </Collapsible>
      )
      expect(header?.className).not.toContain(':hover')
      expect(header?.className).toContain('focus-visible')
    }
  )

  it('leaves room above the content for floating labels and focus rings', () => {
    const { container } = render(
      <Collapsible title="Advanced settings" defaultOpen>
        Proxy settings
      </Collapsible>
    )
    expect(container.querySelector('[data-slot="content"] > div')).toHaveClass(
      'overflow-hidden',
      '-mt-2',
      'pt-2',
      '-mx-1',
      'px-1'
    )
  })
})
