import { render } from '@testing-library/react'
import { useCollapsible, type UseCollapsibleOptions } from '..'
import { axe } from '@test-utils/axe'

const Disclosure = (options: UseCollapsibleOptions) => {
  const { triggerId, triggerProps, regionProps } = useCollapsible(options)
  return (
    <>
      <button type="button" {...triggerProps}>
        Filters
      </button>
      <div {...regionProps} role="region" aria-labelledby={triggerId}>
        <label>
          <input type="checkbox" /> In stock only
        </label>
      </div>
    </>
  )
}

describe('useCollapsible accessibility', () => {
  it('has no violations when closed', async () => {
    const { container } = render(<Disclosure />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations when open', async () => {
    const { container } = render(<Disclosure defaultOpen />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations when disabled', async () => {
    const { container } = render(<Disclosure disabled />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
