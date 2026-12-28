import { render } from '@testing-library/react'
import { RiBankCardLine } from 'react-icons/ri'
import { Accordion, type AccordionItem } from '@/components/accordion'
import { axe } from '@test-utils/axe'

const ITEMS: AccordionItem[] = [
  {
    value: 'billing',
    title: 'Billing',
    description: 'Plans and invoices',
    icon: <RiBankCardLine />,
    content: <p>Billed monthly.</p>,
    action: <button type="button">Edit</button>,
  },
  { value: 'security', title: 'Security', content: <p>Encrypted.</p> },
  {
    value: 'legacy',
    title: 'Legacy plans',
    content: <p>Retired.</p>,
    disabled: true,
  },
]

describe('Accordion accessibility', () => {
  it.each(['outline', 'separated', 'filled', 'ghost'] as const)(
    'has no violations for the %s variant',
    async variant => {
      const { container } = render(
        <Accordion items={ITEMS} variant={variant} defaultValue="billing" />
      )
      expect(await axe(container)).toHaveNoViolations()
    }
  )

  it('has no violations with several items open', async () => {
    const { container } = render(
      <Accordion
        type="multiple"
        items={ITEMS}
        defaultValue={['billing', 'security']}
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with more than six items', async () => {
    const manyItems = Array.from({ length: 8 }, (_, index) => ({
      value: `item-${index}`,
      title: `Question ${index + 1}`,
      content: <p>Answer {index + 1}</p>,
    }))
    const { container } = render(<Accordion items={manyItems} />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('stretches the trigger over the header and rings the header on focus', () => {
    const { container } = render(<Accordion items={ITEMS} size="sm" />)
    const header = container.querySelector('[data-slot="header"]')
    const trigger = container.querySelector('[data-slot="trigger"]')
    expect(header).toHaveClass('relative', 'py-space-sm')
    expect(header?.className).toMatch(
      /has-\[\[data-slot=trigger\]:focus-visible\]:outline-2/
    )
    expect(trigger).toHaveClass('after:absolute', 'after:inset-0')
  })

  it('keeps the action above the stretched trigger', () => {
    const { container } = render(<Accordion items={ITEMS} />)
    expect(container.querySelector('[data-slot="action"]')).toHaveClass(
      'relative',
      'z-10'
    )
  })

  it('has no violations with inset content and a plus indicator', async () => {
    const { container } = render(
      <Accordion
        items={ITEMS}
        variant="filled"
        contentStyle="inset"
        indicator="plus"
        defaultValue="billing"
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with a custom image or render function indicator', async () => {
    const { container } = render(
      <>
        <Accordion
          items={ITEMS}
          indicator={<img src="/arrow.svg" alt="" />}
          defaultValue="billing"
        />
        <Accordion
          items={ITEMS}
          indicator={({ isOpen }) => (isOpen ? <svg /> : <svg />)}
        />
      </>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
