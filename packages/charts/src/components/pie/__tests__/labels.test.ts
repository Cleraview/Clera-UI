import { buildPieOption } from '../buildOption'
import type { BuildPieOptionParams } from '../buildOption'

const baseParams: BuildPieOptionParams = {
  data: [
    { label: 'A', value: 1 },
    { label: 'B', value: 2 },
  ],
  startAngle: 90,
  padAngle: 0,
  borderRadius: 0,
  roseType: false,
  palette: 'categorical',
  showLabels: true,
  labelOnHover: false,
  labelOnClick: false,
  labelPosition: 'outside',
  labelAlignTo: 'none',
  showLabelLine: true,
  showTooltip: true,
  legendPosition: 'bottom',
  scrollableLegend: false,
  highlightOnHover: false,
  selectedMode: false,
  formatValue: v => String(v),
  animate: false,
  emptyMessage: 'No data',
}

type Slice = {
  label?: { show?: boolean; rich?: Record<string, Record<string, unknown>> }
  labelLine?: { show: boolean }
}

const slicesOf = (params: Partial<BuildPieOptionParams>) =>
  (
    buildPieOption({ ...baseParams, ...params }) as {
      series: { data: Slice[] }[]
    }
  ).series[0].data

describe('pie labels', () => {
  it('themes the divider of a rich label', () => {
    const [slice] = slicesOf({
      data: [
        {
          label: 'A',
          value: 1,
          richLabel: {
            formatter: '{title|A}\n{hr|}',
            rich: { title: { fontSize: 14 }, hr: { width: '100%' } },
          },
        },
      ],
    })
    expect(slice.label?.rich?.hr).toEqual({
      width: '100%',
      borderColor: expect.any(String),
    })
    expect(slice.label?.rich?.title).toEqual({ fontSize: 14 })
  })

  it('keeps a rich label without a divider as is', () => {
    const rich = { title: { fontSize: 14 } }
    const [slice] = slicesOf({
      data: [{ label: 'A', value: 1, richLabel: { formatter: 'A', rich } }],
    })
    expect(slice.label?.rich).toEqual(rich)
  })

  it('reveals only the clicked slice when labels show on click', () => {
    const slices = slicesOf({
      labelOnClick: true,
      revealedIndex: { seriesIndex: 0, dataIndex: 1 },
    })
    expect(slices[0].label?.show).toBe(false)
    expect(slices[0].labelLine?.show).toBe(false)
    expect(slices[1].label?.show).toBe(true)
    expect(slices[1].labelLine?.show).toBe(true)
  })
})
