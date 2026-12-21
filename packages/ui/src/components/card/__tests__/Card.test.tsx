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
