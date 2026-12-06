import { buildScatterOption } from '../buildOption'
import type { BuildScatterOptionParams } from '../buildOption'

const baseParams: BuildScatterOptionParams = {
  series: [{ name: 'A', data: [[1, 2]] }],
  palette: 'categorical',
  symbolSize: 8,
  columns: 1,
  width: 600,
  gridLines: true,
  showTooltip: true,
  legendPosition: 'bottom',
  highlightOnHover: false,
  formatValue: v => `${v}u`,
  animate: false,
  emptyMessage: 'No data',
  autoPlay: false,
  playInterval: 2000,
}

type Tooltip = {
  axisPointer?: { type: string; label: Record<string, unknown> }
  formatter: (p: { seriesName: string; value: [number, number] }) => string
}

const tooltipOf = (params: Partial<BuildScatterOptionParams>) =>
  (buildScatterOption({ ...baseParams, ...params }) as { tooltip: Tooltip })
    .tooltip

describe('scatter tooltip', () => {
  it('has no axis pointer by default', () => {
    const tooltip = tooltipOf({})
    expect(tooltip.axisPointer).toBeUndefined()
    expect(tooltip.formatter({ seriesName: 'A', value: [1, 2] })).toBe(
      'A<br/>(1u, 2u)'
    )
  })

  it('adds a cross axis pointer with labels when the crosshair is on', () => {
    const tooltip = tooltipOf({ showCrosshair: true })
    expect(tooltip.axisPointer?.type).toBe('cross')
    expect(tooltip.axisPointer?.label).toEqual(expect.any(Object))
  })
})
