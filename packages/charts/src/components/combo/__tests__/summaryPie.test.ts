import {
  buildComboOption,
  buildSummaryPieSeries,
  resolveSeriesColors,
  summaryPieData,
  SUMMARY_PIE_ID,
} from '../buildOption'
import type { BuildComboOptionParams } from '../buildOption'
import type { ComboSeries } from '../types'

const series: ComboSeries[] = [
  { name: 'Revenue', type: 'bar', data: [10, 20, 30], color: '#111111' },
  { name: 'Cost', type: 'line', data: [5, 15], color: '#222222' },
]

const baseParams: BuildComboOptionParams = {
  categories: ['Jan', 'Feb', 'Mar'],
  series,
  showValues: false,
  showTooltip: true,
  showLegend: true,
  legendPosition: 'top',
  gridLines: true,
  highlightOnHover: false,
  barRadius: 0,
  axisLabelRotate: 0,
  animate: false,
  emptyMessage: 'No data',
}

type PieSlice = { name: string; value: number }
type PieOutput = {
  id: string
  type: string
  center: [string, string]
  radius: unknown
  data: PieSlice[]
  tooltip: { show: boolean }
  label: { show?: boolean; formatter?: unknown }
}

describe('resolveSeriesColors', () => {
  it('uses explicit colors and falls back to the palette', () => {
    const colors = resolveSeriesColors([
      { name: 'A', type: 'bar', data: [], color: '#abcdef' },
      { name: 'B', type: 'bar', data: [] },
    ])
    expect(colors[0]).toBe('#abcdef')
    expect(typeof colors[1]).toBe('string')
    expect(colors[1].length).toBeGreaterThan(0)
  })
})

describe('buildSummaryPieSeries', () => {
  it('builds one slice per series for the active category', () => {
    const pie = buildSummaryPieSeries(series, ['#111111', '#222222'], 2, {
      center: ['50%', '25%'],
      innerRadius: '30%',
      outerRadius: '45%',
      showLabels: true,
      format: v => `$${v}`,
      animate: false,
    }) as unknown as PieOutput
    expect(pie.id).toBe(SUMMARY_PIE_ID)
    expect(pie.tooltip).toEqual({ show: false })
    expect(pie.center).toEqual(['50%', '25%'])
    expect(pie.data.map(d => [d.name, d.value])).toEqual([
      ['Revenue', 30],
      ['Cost', 0],
    ])
  })
})

describe('summaryPieData', () => {
  it('returns the slices for a given category', () => {
    const data = summaryPieData(series, ['#111111', '#222222'], 0) as PieSlice[]
    expect(data.map(d => d.value)).toEqual([10, 5])
  })
})

describe('buildComboOption with a summary pie', () => {
  const pieOf = (option: unknown) =>
    (option as { series: PieOutput[] }).series.find(
      s => s.id === SUMMARY_PIE_ID
    )

  it('adds no pie by default', () => {
    expect(pieOf(buildComboOption(baseParams))).toBeUndefined()
  })

  it('places the pie above the grid using the default share', () => {
    const option = buildComboOption({
      ...baseParams,
      summaryPie: {},
      activeIndex: 1,
    }) as { grid: { top: string } }
    const pie = pieOf(option)!
    expect(option.grid.top).toBe('56%')
    expect(pie.center).toEqual(['50%', '31%'])
    expect(pie.data.map(d => d.value)).toEqual([20, 15])
  })

  it('honors share, radii and the label toggle', () => {
    const option = buildComboOption({
      ...baseParams,
      legendPosition: 'bottom',
      summaryPie: {
        share: 0.4,
        innerRadius: '10%',
        outerRadius: '20%',
        showLabels: false,
      },
    }) as { grid: { top: string } }
    const pie = pieOf(option)!
    expect(option.grid.top).toBe('40%')
    expect(pie.center).toEqual(['50%', '20%'])
    expect(pie.data.map(d => d.value)).toEqual([10, 5])
  })
})
