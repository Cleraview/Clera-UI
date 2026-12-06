import { buildComboOption } from '../buildOption'
import type { BuildComboOptionParams } from '../buildOption'

const baseParams: BuildComboOptionParams = {
  categories: ['Jan', 'Feb'],
  series: [{ name: 'Revenue', type: 'bar', data: [10, 20] }],
  showValues: false,
  showTooltip: true,
  showLegend: false,
  legendPosition: 'bottom',
  gridLines: true,
  highlightOnHover: false,
  barRadius: 0,
  axisLabelRotate: 0,
  animate: false,
  emptyMessage: 'No data',
}

type CategoryAxis = { name?: string; nameLocation?: string }

const xAxisOf = (params: Partial<BuildComboOptionParams>) =>
  (buildComboOption({ ...baseParams, ...params }) as { xAxis: CategoryAxis })
    .xAxis

describe('combo category axis name', () => {
  it('has no name by default', () => {
    expect(xAxisOf({}).name).toBeUndefined()
  })

  it('places the category axis title', () => {
    const plain = xAxisOf({ xAxis: { name: 'Month' } })
    const rotated = xAxisOf({
      axisLabelRotate: 45,
      xAxis: { name: 'Month', position: 'middle', orientation: 'vertical' },
    })
    expect(plain.name).toBe('Month')
    expect(plain.nameLocation).toBe('end')
    expect(rotated.name).toBe('Month')
    expect(rotated.nameLocation).toBe('middle')
  })
})
