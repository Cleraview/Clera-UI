import { createRef, useState } from 'react'
import { render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  Collapsible,
  CollapsibleGroup,
  useCollapsibleGroup,
  type CollapsibleGroupProps,
} from '@/components/collapsible'
import { useCollapsible } from '@/hooks/utilities/use-collapsible'

const SECTIONS = ['Region', 'Retention', 'Audit log']

const trigger = (name: string) => screen.getByRole('button', { name })
const isExpanded = (name: string) =>
  trigger(name).getAttribute('aria-expanded') === 'true'

const Sections = (props: Partial<CollapsibleGroupProps>) => (
  <CollapsibleGroup {...(props as CollapsibleGroupProps)}>
    {SECTIONS.map(section => (
      <Collapsible key={section} value={section} title={section}>
        {section} settings
      </Collapsible>
    ))}
  </CollapsibleGroup>
)

const GroupControls = () => {
  const { openAll, closeAll } = useCollapsibleGroup()
  return (
    <>
      <button type="button" onClick={openAll}>
        Expand all
      </button>
      <button type="button" onClick={closeAll}>
        Collapse all
      </button>
    </>
  )
}

const PlanCard = ({ value }: { value: string }) => {
  const { triggerProps, regionProps } = useCollapsible({ value })
  return (
    <div>
      <button type="button" {...triggerProps}>
        Plan
      </button>
      <div {...regionProps}>Pro plan</div>
    </div>
  )
}

describe('components/CollapsibleGroup', () => {
  describe('single', () => {
    it('keeps one section open at a time', async () => {
      render(<Sections defaultValue="Region" />)
      expect(isExpanded('Region')).toBe(true)
      await userEvent.click(trigger('Retention'))
      expect(isExpanded('Retention')).toBe(true)
      expect(isExpanded('Region')).toBe(false)
    })

    it('reports the open value as a string', async () => {
      const onValueChange = jest.fn()
      render(<Sections onValueChange={onValueChange} />)
      await userEvent.click(trigger('Audit log'))
      expect(onValueChange).toHaveBeenLastCalledWith('Audit log')
      await userEvent.click(trigger('Audit log'))
      expect(onValueChange).toHaveBeenLastCalledWith('')
    })

    it('keeps the open section open with collapsible false', async () => {
      render(<Sections defaultValue="Region" collapsible={false} />)
      await userEvent.click(trigger('Region'))
      expect(isExpanded('Region')).toBe(true)
    })

    it('follows a controlled value', async () => {
      const Controlled = () => {
        const [value, setValue] = useState('Retention')
        return <Sections value={value} onValueChange={setValue} />
      }
      render(<Controlled />)
      expect(isExpanded('Retention')).toBe(true)
      await userEvent.click(trigger('Region'))
      expect(isExpanded('Region')).toBe(true)
      expect(isExpanded('Retention')).toBe(false)
    })
  })

  describe('multiple', () => {
    it('lets several sections stay open and reports an array', async () => {
      const onValueChange = jest.fn()
      render(<Sections type="multiple" onValueChange={onValueChange} />)
      await userEvent.click(trigger('Region'))
      await userEvent.click(trigger('Retention'))
      expect(isExpanded('Region')).toBe(true)
      expect(isExpanded('Retention')).toBe(true)
      expect(onValueChange).toHaveBeenLastCalledWith(['Region', 'Retention'])
    })

    it('opens and closes every section with useCollapsibleGroup', async () => {
      render(
        <CollapsibleGroup type="multiple">
          <GroupControls />
          {SECTIONS.map(section => (
            <Collapsible key={section} value={section} title={section}>
              {section} settings
            </Collapsible>
          ))}
        </CollapsibleGroup>
      )
      await userEvent.click(trigger('Expand all'))
      expect(SECTIONS.every(isExpanded)).toBe(true)
      await userEvent.click(trigger('Collapse all'))
      expect(SECTIONS.some(isExpanded)).toBe(false)
    })
  })

  describe('items', () => {
    it('lets a custom disclosure built with useCollapsible join the group', async () => {
      render(
        <CollapsibleGroup defaultValue="plan">
          <Collapsible value="region" title="Region">
            Region settings
          </Collapsible>
          <PlanCard value="plan" />
        </CollapsibleGroup>
      )
      expect(isExpanded('Plan')).toBe(true)
      await userEvent.click(trigger('Region'))
      expect(isExpanded('Plan')).toBe(false)
      expect(isExpanded('Region')).toBe(true)
    })

    it('ignores the open props of an item tied to the group', () => {
      render(
        <CollapsibleGroup>
          <Collapsible value="region" title="Region" defaultOpen>
            Region settings
          </Collapsible>
        </CollapsibleGroup>
      )
      expect(isExpanded('Region')).toBe(false)
    })

    it('leaves an item without a value on its own', async () => {
      render(
        <CollapsibleGroup defaultValue="region">
          <Collapsible value="region" title="Region">
            Region settings
          </Collapsible>
          <Collapsible title="Notes">Notes</Collapsible>
        </CollapsibleGroup>
      )
      await userEvent.click(trigger('Notes'))
      expect(isExpanded('Notes')).toBe(true)
      expect(isExpanded('Region')).toBe(true)
    })

    it('does not open a disabled item', async () => {
      render(
        <CollapsibleGroup>
          <Collapsible value="region" title="Region" disabled>
            Region settings
          </Collapsible>
        </CollapsibleGroup>
      )
      await userEvent.click(trigger('Region'))
      expect(isExpanded('Region')).toBe(false)
    })
  })

  describe('regions', () => {
    it('names each panel as a region for up to six items', () => {
      render(<Sections />)
      expect(screen.getAllByRole('region', { hidden: true })).toHaveLength(3)
    })

    it('drops the regions for more than six items', () => {
      render(
        <CollapsibleGroup>
          {Array.from({ length: 7 }, (_, index) => (
            <Collapsible key={index} value={`${index}`} title={`Item ${index}`}>
              Content {index}
            </Collapsible>
          ))}
        </CollapsibleGroup>
      )
      expect(screen.queryAllByRole('region', { hidden: true })).toHaveLength(0)
    })
  })

  describe('styling', () => {
    it('draws dividers between rows', () => {
      const { container } = render(<Sections dividers />)
      expect(container.firstElementChild).toHaveClass(
        '[&>*:has([data-collapsible-trigger])~*:has([data-collapsible-trigger])]:border-t'
      )
      expect(trigger('Region')).toHaveAttribute('data-collapsible-trigger')
    })

    it('tightens the rows with density compact', () => {
      const { container } = render(<Sections density="compact" />)
      expect(container.querySelector('[data-slot="header"]')).toHaveClass(
        'py-space-xs'
      )
    })

    it('loosens the rows with density spacious', () => {
      const { container } = render(<Sections density="spacious" />)
      expect(container.querySelector('[data-slot="header"]')).toHaveClass(
        'py-space-md'
      )
    })

    it('forwards the ref and HTML attributes', () => {
      const ref = createRef<HTMLDivElement>()
      render(
        <CollapsibleGroup ref={ref} aria-label="Data settings" id="data">
          <Collapsible value="region" title="Region">
            Region settings
          </Collapsible>
        </CollapsibleGroup>
      )
      expect(ref.current).toHaveAttribute('id', 'data')
      expect(ref.current).toHaveAttribute('aria-label', 'Data settings')
      expect(ref.current).not.toHaveAttribute('type')
    })
  })

  it('throws when useCollapsibleGroup is used outside a group', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation()
    expect(() => renderHook(() => useCollapsibleGroup())).toThrow(
      'useCollapsibleGroup must be used inside CollapsibleGroup'
    )
    consoleError.mockRestore()
  })
})
