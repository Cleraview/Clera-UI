import { resolveCategoricalPalette, resolveSeriesColor } from '@charts/utils'
import { buildPieOption } from '../../pie/buildOption'
import type { ComboSeries } from '../types'

export const SUMMARY_PIE_ID = 'combo-summary-pie'

export function resolveSeriesColors(series: ComboSeries[]): string[] {
  const categorical = resolveCategoricalPalette()
  return series.map((s, i) =>
    resolveSeriesColor(s, categorical[i % categorical.length])
  )
}

type PieSeriesOption = { data: unknown[] } & Record<string, unknown>

export function buildSummaryPieSeries(
  series: ComboSeries[],
  colors: string[],
  activeIndex: number,
  opts: {
    center: [string, string]
    innerRadius?: number | string
    outerRadius: number | string
    showLabels: boolean
    format: (value: number) => string
    animate: boolean
  }
): PieSeriesOption {
  const built = buildPieOption({
    data: series.map((s, i) => ({
      label: s.name,
      value: s.data[activeIndex] ?? 0,
      color: colors[i],
    })),
    innerRadius: opts.innerRadius,
    outerRadius: opts.outerRadius,
    center: opts.center,
    startAngle: 90,
    padAngle: 0,
    borderRadius: 0,
    roseType: false,
    palette: 'categorical',
    showLabels: opts.showLabels,
    labelOnHover: false,
    labelOnClick: false,
    labelPosition: 'outside',
    labelAlignTo: 'none',
    showLabelLine: true,
    labelFormatter: d => `${d.name}: ${opts.format(d.value)} (${d.percent}%)`,
    showTooltip: false,
    showLegend: false,
    legendPosition: 'bottom',
    scrollableLegend: false,
    highlightOnHover: true,
    selectedMode: false,
    formatValue: opts.format,
    animate: opts.animate,
    emptyMessage: '',
  }) as { series?: PieSeriesOption[] }

  const pie = built.series?.[0] ?? ({ data: [] } as PieSeriesOption)
  return { ...pie, id: SUMMARY_PIE_ID, tooltip: { show: false } }
}

export function summaryPieData(
  series: ComboSeries[],
  colors: string[],
  activeIndex: number
): unknown[] {
  return buildSummaryPieSeries(series, colors, activeIndex, {
    center: ['50%', '50%'],
    outerRadius: '50%',
    showLabels: true,
    format: String,
    animate: true,
  }).data
}
