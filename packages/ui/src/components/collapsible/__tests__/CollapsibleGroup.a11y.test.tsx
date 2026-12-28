import { render } from '@testing-library/react'
import { Collapsible, CollapsibleGroup } from '@/components/collapsible'
import { axe } from '@test-utils/axe'

const SECTIONS = ['Region', 'Retention', 'Audit log']

describe('CollapsibleGroup accessibility', () => {
  it('has no violations in single mode with dividers', async () => {
    const { container } = render(
      <CollapsibleGroup defaultValue="Region" dividers density="compact">
        {SECTIONS.map(section => (
          <Collapsible key={section} value={section} title={section}>
            {section} settings
          </Collapsible>
        ))}
      </CollapsibleGroup>
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with several items open', async () => {
    const { container } = render(
      <CollapsibleGroup type="multiple" defaultValue={['Region', 'Retention']}>
        {SECTIONS.map(section => (
          <Collapsible key={section} value={section} title={section}>
            {section} settings
          </Collapsible>
        ))}
      </CollapsibleGroup>
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with more than six items', async () => {
    const { container } = render(
      <CollapsibleGroup>
        {Array.from({ length: 8 }, (_, index) => (
          <Collapsible key={index} value={`${index}`} title={`Item ${index}`}>
            Content {index}
          </Collapsible>
        ))}
      </CollapsibleGroup>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
