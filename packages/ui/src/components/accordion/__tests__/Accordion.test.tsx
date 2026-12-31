import { createRef, useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Accordion, type AccordionItem } from '@/components/accordion'

const ITEMS: AccordionItem[] = [
  { value: 'billing', title: 'Billing', content: 'Billed monthly.' },
  { value: 'security', title: 'Security', content: 'Encrypted at rest.' },
  {
    value: 'legacy',
    title: 'Legacy plans',
    content: 'Retired.',
    disabled: true,
  },
]

const trigger = (name: string) => screen.getByRole('button', { name })
const panelOf = (name: string) =>
  document.getElementById(trigger(name).getAttribute('aria-controls') ?? '')

describe('components/Accordion', () => {
  describe('structure', () => {
    it('puts each trigger inside a level 3 heading by default', () => {
      render(<Accordion items={ITEMS} />)
      expect(
        screen.getByRole('heading', { level: 3, name: 'Billing' })
      ).toContainElement(trigger('Billing'))
    })

    it('uses the heading level you pass', () => {
      render(<Accordion items={ITEMS} headingLevel={2} />)
      expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(3)
    })

    it('ties each trigger to its panel', () => {
      render(<Accordion items={ITEMS} defaultValue="billing" />)
      const panel = panelOf('Billing')
      expect(panel).toHaveTextContent('Billed monthly.')
      expect(panel).toHaveAttribute('role', 'region')
      expect(panel).toHaveAttribute('aria-labelledby', trigger('Billing').id)
    })

    it('drops the region role when there are more than six panels', () => {
      const manyItems = Array.from({ length: 7 }, (_, index) => ({
        value: `item-${index}`,
        title: `Item ${index}`,
        content: `Content ${index}`,
      }))
      render(<Accordion items={manyItems} />)
      expect(screen.queryAllByRole('region')).toHaveLength(0)
    })

    it('forwards the ref and extra attributes to the root', () => {
      const ref = createRef<HTMLDivElement>()
      render(<Accordion ref={ref} items={ITEMS} id="faq" />)
      expect(ref.current).toHaveAttribute('id', 'faq')
    })
  })

  describe('single', () => {
    it('opens one item at a time', async () => {
      render(<Accordion items={ITEMS} defaultValue="billing" />)
      expect(trigger('Billing')).toHaveAttribute('aria-expanded', 'true')
      expect(panelOf('Security')).toHaveAttribute('inert')

      await userEvent.click(trigger('Security'))

      expect(trigger('Security')).toHaveAttribute('aria-expanded', 'true')
      expect(trigger('Billing')).toHaveAttribute('aria-expanded', 'false')
      expect(panelOf('Billing')).toHaveAttribute('inert')
      expect(panelOf('Billing')).toHaveClass('grid-rows-[0fr]')
      expect(panelOf('Security')).toHaveClass('grid-rows-[1fr]')
    })

    it('closes the open item when clicked again', async () => {
      render(<Accordion items={ITEMS} defaultValue="billing" />)
      await userEvent.click(trigger('Billing'))
      expect(trigger('Billing')).toHaveAttribute('aria-expanded', 'false')
    })

    it('keeps one item open with collapsible false', async () => {
      render(
        <Accordion items={ITEMS} defaultValue="billing" collapsible={false} />
      )
      await userEvent.click(trigger('Billing'))
      expect(trigger('Billing')).toHaveAttribute('aria-expanded', 'true')
    })

    it('reports the open value, or an empty string when closed', async () => {
      const onValueChange = jest.fn()
      render(<Accordion items={ITEMS} onValueChange={onValueChange} />)
      await userEvent.click(trigger('Security'))
      expect(onValueChange).toHaveBeenLastCalledWith('security')
      await userEvent.click(trigger('Security'))
      expect(onValueChange).toHaveBeenLastCalledWith('')
    })

    it('follows the value prop', async () => {
      const ControlledAccordion = () => {
        const [value, setValue] = useState('billing')
        return (
          <>
            <button onClick={() => setValue('security')}>Open security</button>
            <Accordion items={ITEMS} value={value} onValueChange={setValue} />
          </>
        )
      }
      render(<ControlledAccordion />)
      await userEvent.click(trigger('Open security'))
      expect(trigger('Security')).toHaveAttribute('aria-expanded', 'true')
      expect(trigger('Billing')).toHaveAttribute('aria-expanded', 'false')
    })
  })

  describe('multiple', () => {
    it('keeps several items open and reports all of them', async () => {
      const onValueChange = jest.fn()
      render(
        <Accordion
          type="multiple"
          items={ITEMS}
          defaultValue={['billing']}
          onValueChange={onValueChange}
        />
      )
      await userEvent.click(trigger('Security'))
      expect(trigger('Billing')).toHaveAttribute('aria-expanded', 'true')
      expect(trigger('Security')).toHaveAttribute('aria-expanded', 'true')
      expect(onValueChange).toHaveBeenLastCalledWith(['billing', 'security'])
    })
  })

  describe('disabled', () => {
    it('disables one item', async () => {
      render(<Accordion items={ITEMS} />)
      expect(trigger('Legacy plans')).toBeDisabled()
      await userEvent.click(trigger('Legacy plans'))
      expect(trigger('Legacy plans')).toHaveAttribute('aria-expanded', 'false')
    })

    it('disables every item with disabled', () => {
      render(<Accordion items={ITEMS} disabled />)
      expect(trigger('Billing')).toBeDisabled()
      expect(trigger('Security')).toBeDisabled()
    })
  })

  describe('keyboard', () => {
    it('moves between triggers with the arrow keys, Home and End', async () => {
      render(<Accordion items={ITEMS.slice(0, 2)} />)
      trigger('Billing').focus()
      await userEvent.keyboard('{ArrowDown}')
      expect(trigger('Security')).toHaveFocus()
      await userEvent.keyboard('{Home}')
      expect(trigger('Billing')).toHaveFocus()
      await userEvent.keyboard('{End}')
      expect(trigger('Security')).toHaveFocus()
    })

    it('opens an item with Enter', async () => {
      render(<Accordion items={ITEMS} />)
      trigger('Billing').focus()
      await userEvent.keyboard('{Enter}')
      expect(trigger('Billing')).toHaveAttribute('aria-expanded', 'true')
    })
  })

  describe('content', () => {
    it('shows the description and icon inside the trigger', () => {
      render(
        <Accordion
          items={[
            {
              value: 'billing',
              title: 'Billing',
              description: 'Plans and invoices',
              icon: <svg data-testid="icon" />,
              content: 'Billed monthly.',
            },
          ]}
        />
      )
      const billing = screen.getByRole('button', { name: /Billing/ })
      expect(billing).toHaveTextContent('Plans and invoices')
      expect(billing).toContainElement(screen.getByTestId('icon'))
    })

    it('aligns the icon, action and indicator to the title line with a description', () => {
      const { container } = render(
        <Accordion
          items={[
            {
              value: 'billing',
              title: 'Billing',
              description: 'Plans and invoices',
              icon: <svg />,
              content: 'Billed monthly.',
              action: <button>Edit</button>,
            },
          ]}
        />
      )
      for (const slot of ['icon', 'action', 'indicator']) {
        expect(container.querySelector(`[data-slot="${slot}"]`)).toHaveClass(
          'self-start'
        )
      }
    })

    it('centers them with iconAlign center', () => {
      const { container } = render(
        <Accordion
          iconAlign="center"
          items={[
            {
              value: 'billing',
              title: 'Billing',
              description: 'Plans and invoices',
              icon: <svg />,
              content: 'Billed monthly.',
            },
          ]}
        />
      )
      expect(container.querySelector('[data-slot="icon"]')).toHaveClass(
        'self-center'
      )
    })

    it('renders the action next to the trigger, not inside it', () => {
      render(
        <Accordion
          items={[
            {
              value: 'billing',
              title: 'Billing',
              content: 'Billed monthly.',
              action: <button>Edit</button>,
            },
          ]}
        />
      )
      expect(trigger('Billing')).not.toContainElement(trigger('Edit'))
    })

    it('puts the chevron before the title with indicatorPosition start', () => {
      render(<Accordion items={ITEMS} indicatorPosition="start" />)
      const button = trigger('Billing')
      expect(button.firstElementChild).toHaveAttribute('data-slot', 'indicator')
    })

    it('puts the chevron at the end of the header, after the action', () => {
      const { container } = render(
        <Accordion
          items={[
            {
              value: 'billing',
              title: 'Billing',
              content: 'Billed monthly.',
              action: <button>Edit</button>,
            },
          ]}
        />
      )
      const header = container.querySelector('[data-slot="header"]')
      expect(header?.lastElementChild).toHaveAttribute('data-slot', 'indicator')
      expect(trigger('Billing')).not.toContainElement(
        header?.lastElementChild as HTMLElement
      )
    })
  })

  describe('styling', () => {
    it.each([
      ['separated', 'gap-space-sm', 'border'],
      ['ghost', 'flex', 'border-b'],
    ] as const)('styles the %s variant', (variant, rootClass, itemClass) => {
      const { container } = render(
        <Accordion items={ITEMS} variant={variant} />
      )
      expect(container.firstChild).toHaveClass(rootClass)
      expect(container.querySelector('[data-slot="item"]')).toHaveClass(
        itemClass
      )
    })

    it('draws outline dividers from the root so item borders can be replaced', () => {
      const { container } = render(
        <Accordion items={ITEMS} variant="outline" />
      )
      expect(container.firstChild).toHaveClass('border', 'divide-y')
      expect(container.querySelector('[data-slot="item"]')).not.toHaveClass(
        'border-t'
      )
    })

    it('keeps the built-in header hover weak so a hover class can replace it', () => {
      const { container } = render(<Accordion items={ITEMS} />)
      const headerClasses = (
        container.querySelector('[data-slot="header"]')?.className ?? ''
      ).split(' ')
      const hoverFill = headerClasses.find(name => name.includes(':bg-'))
      expect(hoverFill).toMatch(/^\[&:where\(/)
    })

    it.each(['outline', 'separated', 'filled', 'ghost'] as const)(
      'drops only the hover styles of %s with hoverEffect false',
      variant => {
        const headerClasses = (hoverEffect: boolean) => {
          const { container, unmount } = render(
            <Accordion
              items={ITEMS}
              variant={variant}
              hoverEffect={hoverEffect}
            />
          )
          const header = container.querySelector('[data-slot="header"]')
          const names = Array.from(header?.classList ?? [])
          unmount()
          return names
        }
        const withHover = headerClasses(true)
        const withoutHover = headerClasses(false)
        expect(withHover.some(name => name.includes(':hover'))).toBe(true)
        expect(withoutHover).toEqual(
          withHover.filter(name => !name.includes(':hover'))
        )
        expect(withoutHover.join(' ')).toContain('focus-visible')
      }
    )

    it('fills each item and raises the open one for filled', () => {
      const { container } = render(
        <Accordion items={ITEMS} variant="filled" defaultValue="billing" />
      )
      const [openItem, closedItem] = Array.from(
        container.querySelectorAll('[data-slot="item"]')
      )
      expect(closedItem).toHaveClass('bg-ds-elevation-surface-sunken')
      expect(openItem).toHaveAttribute('data-state', 'open')
      expect(openItem).toHaveClass(
        'data-[state=open]:bg-ds-elevation-surface-raised',
        'rounded-md'
      )
    })

    it('puts the content in a sunken panel with contentStyle inset', () => {
      render(<Accordion items={ITEMS} contentStyle="inset" />)
      expect(screen.getByText('Billed monthly.')).toHaveClass(
        'rounded-md',
        'bg-ds-elevation-surface-sunken'
      )
    })

    it('turns a plus indicator into a cross when open', async () => {
      const { container } = render(<Accordion items={ITEMS} indicator="plus" />)
      const indicator = container.querySelector('[data-slot="indicator"]')
      expect(indicator).not.toHaveClass('rotate-45')
      await userEvent.click(trigger('Billing'))
      expect(container.querySelector('[data-slot="indicator"]')).toHaveClass(
        'rotate-45'
      )
    })

    it('turns a custom indicator node like the chevron', async () => {
      const { container } = render(
        <Accordion items={ITEMS} indicator={<svg data-testid="arrow" />} />
      )
      const indicator = () => container.querySelector('[data-slot="indicator"]')
      expect(screen.getAllByTestId('arrow')).toHaveLength(3)
      expect(indicator()).not.toHaveClass('rotate-180')
      await userEvent.click(trigger('Billing'))
      expect(indicator()).toHaveClass('rotate-180')
    })

    it('turns a custom indicator at the start a quarter', async () => {
      const { container } = render(
        <Accordion
          items={ITEMS}
          indicator={<svg />}
          indicatorPosition="start"
        />
      )
      await userEvent.click(trigger('Billing'))
      expect(container.querySelector('[data-slot="indicator"]')).toHaveClass(
        'rotate-90'
      )
    })

    it('draws a render function per state without turning it', async () => {
      const { container } = render(
        <Accordion
          items={ITEMS}
          indicator={({ isOpen }) => (
            <span data-testid="sign">{isOpen ? 'minus' : 'plus'}</span>
          )}
        />
      )
      const firstSign = () => screen.getAllByTestId('sign')[0]
      expect(firstSign()).toHaveTextContent('plus')
      await userEvent.click(trigger('Billing'))
      expect(firstSign()).toHaveTextContent('minus')
      expect(
        container.querySelector('[data-slot="indicator"]')
      ).not.toHaveClass('rotate-180', 'transition-transform')
    })

    it('lets an item override the indicator', () => {
      render(
        <Accordion
          items={[
            { ...ITEMS[0], indicator: <svg data-testid="own" /> },
            ITEMS[1],
          ]}
        />
      )
      expect(screen.getAllByTestId('own')).toHaveLength(1)
    })

    it('sizes custom images and svgs to the size scale', () => {
      const { container } = render(
        <Accordion
          items={ITEMS}
          size="sm"
          indicator={<img src="/a.svg" alt="" />}
        />
      )
      expect(container.querySelector('[data-slot="indicator"]')).toHaveClass(
        '[&_img]:size-4',
        '[&_svg]:size-4'
      )
    })

    it('lets the action wrap below the title, lined up with it', () => {
      const { container } = render(
        <Accordion
          items={[
            {
              value: 'production',
              title: 'Production',
              icon: <svg />,
              content: 'Live.',
              action: <button>Redeploy</button>,
            },
          ]}
        />
      )
      const action = container.querySelector('[data-slot="action"]')
      const row = action?.parentElement
      const lead = row?.firstElementChild
      expect(action).toHaveClass('flex-wrap', 'min-w-0')
      expect(action).not.toHaveClass('shrink-0')
      expect(row).toHaveClass('flex-wrap')
      expect(row).toHaveStyle({
        paddingInlineStart: 'calc(1 * (1.25rem + var(--spacing-space-sm)))',
      })
      expect(lead).toHaveClass('basis-40')
      expect(lead).toHaveStyle({
        marginInlineStart:
          'calc(-1 * calc(1 * (1.25rem + var(--spacing-space-sm))))',
      })
    })

    it('keeps the indicator on the title row when the action wraps', () => {
      const { container } = render(
        <Accordion
          items={[{ ...ITEMS[0], action: <button>Redeploy</button> }]}
        />
      )
      const header = container.querySelector('[data-slot="header"]')
      expect(header?.lastElementChild).toHaveAttribute('data-slot', 'indicator')
      expect(
        container.querySelector('[data-slot="action"]')?.parentElement
      ).not.toBe(header)
    })

    it('lines the content up with the title after an icon', () => {
      render(
        <Accordion
          items={[
            {
              value: 'billing',
              title: 'Billing',
              icon: <svg />,
              content: 'Billed monthly.',
            },
          ]}
          indicatorPosition="start"
        />
      )
      expect(screen.getByText('Billed monthly.')).toHaveStyle({
        marginInlineStart: 'calc(2 * (1.25rem + var(--spacing-space-sm)))',
      })
    })

    it('does not indent content without leading parts', () => {
      render(<Accordion items={ITEMS} />)
      expect(screen.getByText('Billed monthly.').style.marginInlineStart).toBe(
        ''
      )
    })

    it('rounds the box for outline and each item for separated', () => {
      const { container, rerender } = render(
        <Accordion items={ITEMS} rounded="sm" />
      )
      expect(container.firstChild).toHaveClass('rounded-sm')
      rerender(<Accordion items={ITEMS} rounded="sm" variant="separated" />)
      expect(container.querySelector('[data-slot="item"]')).toHaveClass(
        'rounded-sm'
      )
    })

    it('adds classNames to each part', () => {
      const { container } = render(
        <Accordion
          items={[
            {
              value: 'billing',
              title: 'Billing',
              description: 'Plans',
              icon: <svg />,
              content: 'Billed monthly.',
              action: <button>Edit</button>,
            },
          ]}
          classNames={{
            item: 'custom-item',
            header: 'custom-header',
            trigger: 'custom-trigger',
            icon: 'custom-icon',
            title: 'custom-title',
            description: 'custom-description',
            indicator: 'custom-indicator',
            action: 'custom-action',
            content: 'custom-content',
          }}
        />
      )
      for (const slot of [
        'item',
        'header',
        'trigger',
        'icon',
        'title',
        'description',
        'indicator',
        'action',
      ]) {
        expect(container.querySelector(`[data-slot="${slot}"]`)).toHaveClass(
          `custom-${slot}`
        )
      }
      const body = container.querySelector(
        '[data-slot="content"] .custom-content'
      )
      expect(body).toHaveTextContent('Billed monthly.')
      expect(body).toHaveClass('pb-space-md')
      expect(screen.getByText('Billed monthly.')).not.toHaveClass(
        'custom-content'
      )
    })
  })
})
