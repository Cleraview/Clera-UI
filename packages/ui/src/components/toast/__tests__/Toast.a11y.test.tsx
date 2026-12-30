import { render } from '@testing-library/react'
import { MdErrorOutline } from 'react-icons/md'
import { Toast } from '@/components/toast'
import { axe } from '@test-utils/axe'

describe('components/toast accessibility', () => {
  it('has no violations for a toast', async () => {
    const { container } = render(
      <Toast title="Plan saved" description="Your team is now on Business." />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with an icon, action button and close button', async () => {
    const { container } = render(
      <Toast
        variant="destructive"
        icon={<MdErrorOutline aria-hidden />}
        title="Could not save"
        description="Check your connection and try again."
        button={{ label: 'Retry' }}
        closable={{ label: 'Dismiss error' }}
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
