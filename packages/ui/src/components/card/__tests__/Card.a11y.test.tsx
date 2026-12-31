import { act, render } from '@testing-library/react'
import { Card } from '@/components/card'
import { axe } from '@test-utils/axe'

const image = { src: '/report.jpg', width: 400, height: 240 }

const settleLinks = () =>
  act(() => new Promise(resolve => setTimeout(resolve, 10)))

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
    await settleLinks()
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
    await settleLinks()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations for a linked card with decorative media', async () => {
    const { container } = render(
      <ul>
        <li>
          <Card
            bordered
            title="Color"
            description="Tokens that switch with the theme."
            link="/foundations/colors/"
          >
            <Card.Media decorative>
              <div>
                <button type="button">Preview control</button>
                <img src="/chart.png" alt="Bar chart" />
              </div>
            </Card.Media>
          </Card>
        </li>
      </ul>
    )
    await settleLinks()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations for a card with a title and a form inside', async () => {
    const { container } = render(
      <Card bordered title="Address" titleAs="h2" description="Where we ship">
        <Card.Content>
          <label htmlFor="city">City</label>
          <input id="city" defaultValue="Portland" />
        </Card.Content>
      </Card>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
