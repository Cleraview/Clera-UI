import { render } from '@testing-library/react'
import { RiSettings3Line } from 'react-icons/ri'
import { Collapsible } from '@/components/collapsible'
import { axe } from '@test-utils/axe'

describe('Collapsible accessibility', () => {
  it.each([
    ['ghost', false],
    ['ghost', true],
    ['outline', false],
    ['outline', true],
  ] as const)(
    'has no violations for %s when open is %s',
    async (variant, isOpen) => {
      const { container } = render(
        <Collapsible
          title="Advanced settings"
          description="Proxy and cache"
          icon={<RiSettings3Line />}
          action={<button type="button">Reset</button>}
          variant={variant}
          defaultOpen={isOpen}
        >
          <p>Proxy settings</p>
        </Collapsible>
      )
      expect(await axe(container)).toHaveNoViolations()
    }
  )

  it('has no violations when disabled', async () => {
    const { container } = render(
      <Collapsible title="Advanced settings" disabled>
        <p>Proxy settings</p>
      </Collapsible>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
