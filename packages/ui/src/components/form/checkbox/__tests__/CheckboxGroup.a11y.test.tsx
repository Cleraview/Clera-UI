import { render, screen } from '@testing-library/react'
import { CheckboxGroup } from '@/components/form/checkbox'
import { axe } from '@/test-utils/axe'

jest.setTimeout(20000)

describe('components/form/checkbox accessibility', () => {
  it('has no violations for a checkbox group', async () => {
    const { container } = render(
      <CheckboxGroup
        aria-label="Notifications"
        options={[
          { label: 'Email', value: 'email' },
          { label: 'SMS', value: 'sms' },
        ]}
        value={['email']}
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
  it('names the group by aria-labelledby over aria-label and name', () => {
    render(
      <>
        <h3 id="channels">Channels</h3>
        <CheckboxGroup
          name="channels"
          aria-label="Ignored"
          aria-labelledby="channels"
          options={[{ label: 'Email', value: 'email' }]}
        />
      </>
    )
    expect(screen.getByRole('group', { name: 'Channels' })).toBeInTheDocument()
  })

  it('falls back to the field name when no label is given', () => {
    render(
      <CheckboxGroup
        name="topics"
        options={[{ label: 'News', value: 'news' }]}
      />
    )
    expect(screen.getByRole('group', { name: 'topics' })).toBeInTheDocument()
  })
})
