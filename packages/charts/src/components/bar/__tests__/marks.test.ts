import { buildBarOption } from '../buildOption'
import type { BuildBarOptionParams } from '../buildOption'

const baseParams: BuildBarOptionParams = {
  data: [
    { label: 'A', value: 10 },
    { label: 'B', value: 20 },
  ],
  isHorizontal: false,
  showValues: false,
  formatValue: v => `${v}u`,
  showTooltip: true,
  tooltipTrigger: 'item',
  axisPointerLabel: false,
  showValueAxis: true,
  legendPosition: 'bottom',
  stacked: false,
  stackMode: 'normal',
  highlightOnHover: false,
  showTrack: false,
  palette: 'brand',
  barRadius: 4,
  sort: 'none',
  markPoints: [],
  axisBreaks: [],
  axisBreakExpandable: false,
  zoom: false,
  zoomSlider: false,
  selectable: false,
  axisLabelRotate: 0,
  animate: false,
  emptyMessage: 'No data',
}

type MarkLine = {
  lineStyle: { color: string }
  label: { formatter: (p: { value: number }) => string }
  data: { type: string }[]
}

const markLineOf = (params: Partial<BuildBarOptionParams>) =>
  (
    buildBarOption({ ...baseParams, ...params }) as {
      series: { markLine?: MarkLine }[]
    }
  ).series.find(s => s.markLine)?.markLine

describe('bar average reference line', () => {
  it('uses the subtle theme color with the categorical palette', () => {
    const categorical = markLineOf({
      palette: 'categorical',
      referenceLine: 'average',
    })!
    const brand = markLineOf({ referenceLine: 'average' })!
    expect(categorical.data).toEqual([{ type: 'average', name: 'Avg' }])
    expect(categorical.lineStyle.color).not.toBe(brand.lineStyle.color)
    expect(categorical.label.formatter({ value: 14.6 })).toBe('15u')
  })
})
