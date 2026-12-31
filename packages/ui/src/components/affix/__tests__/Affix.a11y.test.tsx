import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Affix } from '@/components/affix'
import { axe } from '@test-utils/axe'

describe('components/affix accessibility', () => {
  it('has no violations around a group of actions', async () => {
    const { container } = render(
      <Affix>
        <div role="group" aria-label="Profile actions">
          <button type="button">Save</button>
        </div>
      </Affix>
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('adds no role and no extra stop for the keyboard', async () => {
    const { container } = render(
      <Affix>
        <button type="button">Save</button>
      </Affix>
    )
    expect(container.firstElementChild).not.toHaveAttribute('role')
    expect(container.firstElementChild).not.toHaveAttribute('tabindex')
    await userEvent.tab()
    expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus()
  })
})
