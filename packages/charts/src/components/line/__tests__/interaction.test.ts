import { buildLineOption } from '../buildOption'
import type { BuildLineOptionParams } from '../buildOption'

const baseParams: BuildLineOptionParams = {
  categories: ['Jan', 'Feb'],
  series: [{ name: 'Sales', data: [10, 20] }],
  xAxisType: 'category',
  curve: 'straight',
  palette: 'categorical',
  showSymbol: true,
  symbolSize: 6,
  lineWidth: 2,
  connectNulls: false,
  showValueAxis: true,
  axisLabelRotate: 0,
  showTooltip: true,
  tooltipTrigger: 'item',
  legendPosition: 'bottom',
  highlightOnHover: false,
  markPoints: [],
  zoom: false,
  zoomSlider: false,
  toolbox: false,
  sparkline: false,
  formatValue: v => `${v}u`,
  animate: false,
  emptyMessage: 'No data',
}

type Tooltip = {
  formatter: (p: unknown) => string
  axisPointer?: {
    label: {
      formatter: (p: { axisDimension?: string; value: number }) => string
    }
  }
}

const tooltipOf = (params: Partial<BuildLineOptionParams>) =>
  (buildLineOption({ ...baseParams, ...params }) as { tooltip: Tooltip })
    .tooltip

describe('line tooltip', () => {
  it('formats an item by category name', () => {
    const tooltip = tooltipOf({})
    expect(tooltip.axisPointer).toBeUndefined()
    expect(
      tooltip.formatter({ name: 'Feb', value: 20, seriesName: 'Sales' })
    ).toBe('Feb: 20u')
  })

  it('formats a time point and names the series when there are many', () => {
    const tooltip = tooltipOf({
      xAxisType: 'time',
      categories: undefined,
      formatX: v => `day ${v}`,
      series: [
        { name: 'A', data: [[1, 5]] },
        { name: 'B', data: [[1, 7]] },
      ],
    })
    expect(
      tooltip.formatter([{ value: [1, 7], seriesName: 'B', marker: '*' }])
    ).toBe('*day 1 · B: 7u')
  })

  it('formats axis pointer labels per dimension', () => {
    const tooltip = tooltipOf({
      tooltipTrigger: 'axis',
      formatX: v => `x${v}`,
    })
    const label = tooltip.axisPointer!.label
    expect(label.formatter({ axisDimension: 'y', value: 12.6 })).toBe('13u')
    expect(label.formatter({ axisDimension: 'x', value: 3 })).toBe('x3')
  })
})
