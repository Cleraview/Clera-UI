import { render, screen } from '@testing-library/react'
import { Card } from '@/components/card'

const image = { src: '/report.jpg', width: 400, height: 240 }

describe('components/Card', () => {
  it('renders a text title as an h3 by default', () => {
    render(<Card title="Project report" />)
    expect(
      screen.getByRole('heading', { level: 3, name: 'Project report' })
    ).toBeInTheDocument()
  })

  it('renders the title with the element from titleAs', () => {
    const { rerender } = render(<Card title="Project report" titleAs="h2" />)
    expect(
      screen.getByRole('heading', { level: 2, name: 'Project report' })
    ).toBeInTheDocument()
    rerender(<Card title="Project report" titleAs="p" />)
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(screen.getByText('Project report').tagName).toBe('P')
  })

  it('names the card link after a text title', () => {
    render(<Card title="Project report" link="/reports/1" />)
    expect(
      screen.getByRole('link', { name: 'Project report' })
    ).toHaveAttribute('href', '/reports/1')
  })

  it('names the card link with linkLabel when set', () => {
    render(
      <Card
        title={<span>Custom title</span>}
        link="/reports/1"
        linkLabel="Open the project report"
      />
    )
    expect(
      screen.getByRole('link', { name: 'Open the project report' })
    ).toBeInTheDocument()
  })

  it('treats a thumbnail without thumbnailMeta as decorative', () => {
    const { container } = render(<Card title="Report" thumbnail={image} />)
    expect(container.querySelector('img')).toHaveAttribute('alt', '')
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('uses thumbnailMeta as the alt text', () => {
    render(
      <Card
        title="Report"
        thumbnail={image}
        thumbnailMeta="Bar chart of weekly sign ups"
      />
    )
    expect(
      screen.getByRole('img', { name: 'Bar chart of weekly sign ups' })
    ).toBeInTheDocument()
  })

  it('hides the meta separators from screen readers', () => {
    const { container } = render(
      <Card title="Report" metaItems={['Product', 'March 2026']} />
    )
    expect(screen.getByText('|')).toHaveAttribute('aria-hidden', 'true')
    expect(container).toHaveTextContent('Product|March 2026')
  })
})

describe('components/Card media and links', () => {
  it('renders Card.Media content in place of the thumbnail', () => {
    render(
      <Card title="Color">
        <Card.Media className="aspect-[4/3]">
          <div data-testid="preview">chart</div>
        </Card.Media>
      </Card>
    )
    const wrapper = screen.getByTestId('preview').parentElement
    expect(wrapper).toHaveClass('aspect-[4/3]', 'overflow-hidden')
    expect(wrapper).not.toHaveAttribute('aria-hidden')
  })

  it('hides decorative media from assistive tech and focus', () => {
    render(
      <Card title="Color">
        <Card.Media decorative>
          <button type="button">Inside</button>
        </Card.Media>
      </Card>
    )
    const wrapper = screen.getByText('Inside').parentElement
    expect(wrapper).toHaveAttribute('aria-hidden', 'true')
    expect(wrapper).toHaveAttribute('inert')
    expect(wrapper).toHaveClass('pointer-events-none')
    expect(screen.queryByRole('button', { name: 'Inside' })).toBeNull()
  })

  it('renders the link with linkAs', () => {
    const RouterLink = ({ href, ...props }: { href: string }) => (
      <a data-router href={href} {...props} />
    )
    render(<Card title="Color" link="/colors/" linkAs={RouterLink} />)
    expect(screen.getByRole('link', { name: 'Color' })).toHaveAttribute(
      'data-router'
    )
  })

  it('describes the card link with the description', () => {
    render(
      <Card
        title="Color"
        description="Tokens that switch with the theme."
        link="/colors/"
      />
    )
    expect(
      screen.getByRole('link', { name: 'Color' })
    ).toHaveAccessibleDescription('Tokens that switch with the theme.')
  })

  it('accepts a node as the description', () => {
    render(
      <Card
        title="Color"
        description={
          <>
            Tokens for <strong>light and dark</strong>
          </>
        }
        link="/colors/"
      />
    )
    expect(
      screen.getByRole('link', { name: 'Color' })
    ).toHaveAccessibleDescription('Tokens for light and dark')
  })

  it('adds the hover styles only to linked cards', () => {
    const { container, rerender } = render(<Card title="Color" bordered />)
    expect(container.firstChild).not.toHaveClass(
      'motion-safe:hover:scale-[1.02]'
    )
    rerender(<Card title="Color" bordered link="/colors/" />)
    expect(container.firstChild).toHaveClass(
      'motion-safe:hover:scale-[1.02]',
      'group/card'
    )
  })
})
