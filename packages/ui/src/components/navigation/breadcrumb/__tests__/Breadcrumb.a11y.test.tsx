import { render } from '@testing-library/react'
import { Breadcrumb } from '@/components/navigation/breadcrumb'
import { axe } from '@/test-utils/axe'

describe('components/breadcrumb accessibility', () => {
  it('has no violations for a breadcrumb', async () => {
    const { container } = render(
      <Breadcrumb
        items={[
          { label: 'Workspaces', href: '/workspaces' },
          { label: 'Billing', href: '/billing' },
          { label: 'Invoices' },
        ]}
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
