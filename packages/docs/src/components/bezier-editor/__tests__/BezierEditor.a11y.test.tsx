import { render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { BezierEditor } from '@/components/bezier-editor'

const violationsIn = async (container: HTMLElement) => {
  const results = await axe.run(container, {
    rules: { region: { enabled: false } },
  })
  return results.violations.map(violation => violation.id)
}

describe('BezierEditor accessibility', () => {
  it('has no axe violations', async () => {
    const { container } = render(
      <BezierEditor value="ease" onValueChange={jest.fn()} />
    )
    expect(await violationsIn(container)).toEqual([])
  })

  it('names both curve handles', () => {
    render(<BezierEditor value="ease" onValueChange={jest.fn()} />)
    expect(screen.getByRole('slider', { name: 'Start handle' })).toBeVisible()
    expect(screen.getByRole('slider', { name: 'End handle' })).toBeVisible()
  })
})
