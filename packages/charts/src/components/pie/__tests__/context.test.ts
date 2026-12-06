import { createPieContext } from '../buildOption/context'
import type { BuildPieOptionParams } from '../buildOption'

const theme = {
  text: '#111',
  subtle: '#666',
  border: '#ddd',
  surface: '#fff',
  sunken: '#f5f5f5',
  neutral: '#999',
  inverse: '#000',
}

const baseParams: BuildPieOptionParams = {
  data: [
    { label: 'Alpha', value: 1 },
    { label: 'Beta', value: 2 },
  ],
  startAngle: 90,
  padAngle: 0,
  borderRadius: 0,
  roseType: false,
  palette: 'categorical',
  showLabels: false,
  labelOnHover: false,
  labelOnClick: false,
  labelPosition: 'outside',
  labelAlignTo: 'none',
  showLabelLine: false,
  showTooltip: true,
  legendPosition: 'bottom',
  scrollableLegend: false,
  highlightOnHover: false,
  selectedMode: false,
  formatValue: v => String(v),
  animate: false,
  emptyMessage: 'No data',
}

const ctxFor = (extra: Partial<BuildPieOptionParams> = {}) =>
  createPieContext({ ...baseParams, ...extra }, theme)

describe('createPieContext', () => {
  it('centers the pie away from a top or bottom legend', () => {
    expect(ctxFor({ legendPosition: 'top' }).defaultCenter()).toEqual([
      '50%',
      '56%',
    ])
    expect(ctxFor({ legendPosition: 'bottom' }).defaultCenter()).toEqual([
      '50%',
      '46%',
    ])
  })

  it('uses percentage centers for side legends when the width is unknown', () => {
    expect(ctxFor({ legendPosition: 'left' }).defaultCenter()).toEqual([
      '56%',
      '50%',
    ])
    expect(ctxFor({ legendPosition: 'right' }).defaultCenter()).toEqual([
      '44%',
      '50%',
    ])
  })

  it('uses pixel centers and radius for side legends when the width is known', () => {
    const left = ctxFor({ legendPosition: 'left', width: 600, height: 400 })
    const right = ctxFor({ legendPosition: 'right', width: 600, height: 400 })
    const pieAreaW = 600 - left.sideLegendWidth
    expect(left.defaultCenter()).toEqual([
      Math.round(left.sideLegendWidth + pieAreaW / 2),
      '50%',
    ])
    expect(right.defaultCenter()).toEqual([Math.round(pieAreaW / 2), '50%'])
    expect(right.resolveRadius()).toEqual([
      0,
      Math.round(Math.min(pieAreaW, 400) * 0.375),
    ])
  })

  it('stays centered when the legend is hidden or there are many series', () => {
    expect(ctxFor({ showLegend: false }).defaultCenter()).toEqual([
      '50%',
      '50%',
    ])
    expect(
      ctxFor({
        series: [{ data: baseParams.data }, { data: baseParams.data }],
      }).defaultCenter()
    ).toEqual(['50%', '50%'])
  })

  it('picks a default outer radius per layout', () => {
    expect(ctxFor().resolveRadius()).toEqual([0, '75%'])
    expect(ctxFor({ geo: { map: 'world' } }).resolveRadius()).toEqual([0, 24])
    const calendar = ctxFor({
      calendar: { range: '2024-01', cellSize: 100 },
    })
    expect(calendar.resolveRadius('10%')).toEqual(['10%', 38])
  })

  it('builds a brand ramp with at least one color', () => {
    const ctx = ctxFor()
    expect(ctx.brandRamp(0)).toHaveLength(1)
    expect(ctx.brandRamp(4)).toHaveLength(4)
  })
})
