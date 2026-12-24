import { render } from '@testing-library/react'
import { TreeNav } from '@/components/navigation/tree-nav'
import { axe } from '@/test-utils/axe'
import { sections } from '../__stories__/treeNavSample'

describe('components/tree-nav accessibility', () => {
  it('has no violations with a current page, badges and disabled pages', async () => {
    const { container } = render(
      <TreeNav
        sections={sections}
        currentHref="/components/form/switch/"
        aria-label="Documentation"
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations on a linked section landing page', async () => {
    const { container } = render(
      <TreeNav
        sections={sections}
        currentHref="/charts/"
        aria-label="Documentation"
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with collapsed sections', async () => {
    const { container } = render(
      <TreeNav sections={sections} expanded={[]} aria-label="Documentation" />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
