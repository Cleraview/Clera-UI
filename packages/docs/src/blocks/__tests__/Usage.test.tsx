import { render, screen } from '@testing-library/react'
import { Do, DoDont, Dont, UsageScene } from '../Usage'

describe('UsageScene', () => {
  it('renders an inert preview with a label and caption', () => {
    render(
      <UsageScene label="Messages" title="Team chat" description="A thread.">
        <button type="button">Reply</button>
      </UsageScene>
    )
    expect(screen.getByText('Messages')).toBeInTheDocument()
    expect(screen.getByRole('figure')).toHaveTextContent('Team chat. A thread.')
    expect(screen.getByText('Reply').closest('[inert]')).not.toBeNull()
  })

  it('leaves out the caption when there is no title or description', () => {
    const { container } = render(<UsageScene>content</UsageScene>)
    expect(container.querySelector('figcaption')).toBeNull()
  })
})

describe('DoDont', () => {
  it('renders a do and a dont card with their captions', () => {
    const { container } = render(
      <DoDont>
        <Do caption="Group messages.">preview</Do>
        <Dont caption="Repeat names.">preview</Dont>
      </DoDont>
    )
    expect(screen.getByText('Do')).toBeInTheDocument()
    expect(screen.getByText("Don't")).toBeInTheDocument()
    expect(screen.getByText('Group messages.')).toBeInTheDocument()
    expect(container.querySelector('[data-guidance="do"]')).not.toBeNull()
    expect(container.querySelector('[data-guidance="dont"]')).not.toBeNull()
  })
})
