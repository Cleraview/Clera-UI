import { buildItemHighlight } from '@charts/utils'
import type { ScatterSeries } from '../types'
import type { ScatterContext } from './context'

function trendLineMark(s: ScatterSeries, color: string, labelColor: string) {
  if (!s.trendLine) return {}
  return {
    markLine: {
      animation: false,
      symbol: 'none',
      lineStyle: { type: 'solid' as const, color, width: 1.5 },
      emphasis: { lineStyle: { color, width: 3 } },
      blur: { lineStyle: { color, opacity: 1 } },
      label: {
        formatter: s.trendLine.label ?? '',
        align: 'right' as const,
        color: labelColor,
      },
      tooltip: { formatter: s.trendLine.label ?? '' },
      data: [
        [
          { coord: s.trendLine.from, symbol: 'none' },
          { coord: s.trendLine.to, symbol: 'none' },
        ],
      ],
    },
  }
}

export function buildScatterSeries(ctx: ScatterContext) {
  const { params, theme, colorFor, axisIndex } = ctx
  const { series, symbolSize, aggregate, highlightOnHover } = params

  return series.map((s, i) => {
    const color = colorFor(s, i)
    return {
      name: s.name,
      type: 'scatter' as const,
      data: s.data,
      symbolSize: s.symbolSize ?? symbolSize,
      itemStyle: { color },
      ...axisIndex(s),
      ...(aggregate
        ? {
            id: s.name,
            dataGroupId: s.name,
            universalTransition: { enabled: true },
          }
        : {}),
      ...buildItemHighlight(color, highlightOnHover),
      ...trendLineMark(s, color, theme.text),
    }
  })
}

export function buildRegressionSeries(ctx: ScatterContext) {
  const { params, theme, colorFor, axisIndex } = ctx

  return params.series.flatMap((s, i) => {
    if (!s.regression) return []
    const color = colorFor(s, i)
    return [
      {
        name: `${s.name} (fit)`,
        type: 'line' as const,
        data: s.regression.points,
        smooth: s.regression.smooth ?? true,
        symbol: 'none' as const,
        z: 3,
        lineStyle: { color, width: 2 },
        itemStyle: { color },
        emphasis: { disabled: true },
        blur: { lineStyle: { color, opacity: 1 } },
        ...axisIndex(s),
        ...(s.regression.label
          ? {
              endLabel: {
                show: true,
                formatter: s.regression.label,
                align: 'right' as const,
                color: theme.text,
                fontSize: 14,
              },
            }
          : {}),
      },
    ]
  })
}
