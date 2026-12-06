import { buildScatterOption } from '../buildOption'
import type { BuildScatterOptionParams } from '../buildOption'

const baseParams: BuildScatterOptionParams = {
  series: [],
  palette: 'categorical',
  symbolSize: 8,
  columns: 1,
  width: 600,
  gridLines: true,
  showTooltip: true,
  legendPosition: 'bottom',
  highlightOnHover: false,
  formatValue: v => String(v),
  animate: false,
  emptyMessage: 'No data',
  autoPlay: false,
  playInterval: 2000,
  steps: [
    {
      label: 'Start',
      series: [{ name: 'A', data: [[1, 2]] }],
      boundary: { center: [1, 2], radius: 3 },
    },
  ],
}

type RenderItem = (
  params: unknown,
  api: {
    coord: (v: number[]) => number[]
    size: (v: number[]) => number[]
    value: (i: number) => number
  }
) => {
  type: string
  shape: Record<string, number>
  style: Record<string, unknown>
}

type TimelineOption = {
  timeline: { label: { formatter: (i: number) => string } }
  baseOption: {
    title?: { text: string; left: string }
    grid: { top: number }
  }
  options: { series: { type: string; renderItem?: RenderItem }[] }[]
}

describe('scatter timeline', () => {
  it('draws the boundary as a dashed ellipse in chart coordinates', () => {
    const option = buildScatterOption(baseParams) as unknown as TimelineOption
    const custom = option.options[0].series.find(s => s.type === 'custom')!
    const values = [4, 5, 6]
    const shape = custom.renderItem!(
      {},
      {
        value: i => values[i],
        coord: ([x, y]) => [x * 10, y * 10],
        size: ([w, h]) => [w * 2, h * 3],
      }
    )
    expect(shape.type).toBe('ellipse')
    expect(shape.shape).toEqual({ cx: 40, cy: 50, rx: 12, ry: 18 })
    expect(shape.style).toMatchObject({
      fill: 'transparent',
      lineDash: [4, 4],
      lineWidth: 2,
    })
  })

  it('adds a centered title and pushes the grid down', () => {
    const plain = buildScatterOption(baseParams) as unknown as TimelineOption
    const titled = buildScatterOption({
      ...baseParams,
      title: 'Clusters',
    }) as unknown as TimelineOption
    expect(plain.baseOption.title).toBeUndefined()
    expect(titled.baseOption.title).toMatchObject({
      text: 'Clusters',
      left: 'center',
    })
    expect(titled.baseOption.grid.top).toBeGreaterThan(
      plain.baseOption.grid.top
    )
  })

  it('labels timeline steps and falls back for unlabeled ones', () => {
    const option = buildScatterOption(baseParams) as unknown as TimelineOption
    expect(option.timeline.label.formatter(0)).toBe('Start')
    expect(option.timeline.label.formatter(5)).toBe('step 5')
  })
})
