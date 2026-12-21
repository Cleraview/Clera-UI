import { render } from '@testing-library/react'
import { Card } from '@/components/card'
import { axe } from '@/test-utils/axe'

const image = { src: '/report.jpg', width: 400, height: 240 }

describe('components/card accessibility', () => {
  it('has no violations for a clickable card with a thumbnail', async () => {
    const { container } = render(
      <Card
        title="Project report"
        description="View all your KPIs in one place."
        link="/reports/1"
        thumbnail={image}
        metaItems={['Product', 'March 2026']}
        metaLinkLabel="Read more"
        badge={{ label: 'Agile' }}
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations for a clickable card with custom content', async () => {
    const { container } = render(
      <Card link="/reports/1" linkLabel="Custom title">
        <Card.Content>
          <h3>Custom title</h3>
          <p>Any content</p>
        </Card.Content>
      </Card>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
