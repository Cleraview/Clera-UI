import {
  resolveVariant,
  resolveVariantOrColor,
  withAlpha,
  toArray,
  valueOf,
} from '@charts/utils'
import type { LineContext } from './context'

export function buildLineAnnotations(ctx: LineContext) {
  const { params, theme, seriesColors } = ctx
  const { referenceLine, markArea, markPoints, formatValue } = params
  const refs = toArray(referenceLine)
  const areas = toArray(markArea)

  const markLine = refs.length
    ? {
        silent: true,
        symbol: 'none' as const,
        data: refs.map(r => ({
          [r.axis === 'x' ? 'xAxis' : 'yAxis']: r.value,
          lineStyle: {
            color: r.color ?? theme.subtle,
            type: 'dashed' as const,
            width: 1.5,
          },
          label: {
            show: Boolean(r.label),
            position: 'insideEndTop' as const,
            color: r.color ?? theme.subtle,
            fontSize: 11,
            backgroundColor: theme.surface,
            borderColor: theme.border,
            borderWidth: 1,
            borderRadius: 4,
            padding: [2, 6] as [number, number],
            formatter: () => r.label ?? formatValue(r.value),
          },
        })),
      }
    : undefined

  const markAreaOpt = areas.length
    ? {
        silent: true,
        data: areas.map(a => {
          const dim = (a.axis ?? 'x') === 'y' ? 'yAxis' : 'xAxis'
          return [
            {
              [dim]: a.from,
              itemStyle: { color: withAlpha(a.color ?? theme.subtle, 0.1) },
              label: {
                show: Boolean(a.label),
                position: 'insideTop' as const,
                color: theme.subtle,
                fontSize: 11,
                formatter: () => a.label ?? '',
              },
            },
            { [dim]: a.to },
          ]
        }),
      }
    : undefined

  const markPointOpt = markPoints.length
    ? {
        symbol: 'pin' as const,
        symbolSize: 42,
        data: markPoints.map(type => ({ type })),
        itemStyle: { color: seriesColors[0] },
        emphasis: { disabled: true },
        label: {
          color: theme.inverse,
          fontSize: 11,
          formatter: (p: { value: number | unknown[] }) =>
            formatValue(valueOf(p.value)),
        },
      }
    : undefined

  return {
    ...(markLine ? { markLine } : {}),
    ...(markAreaOpt ? { markArea: markAreaOpt } : {}),
    ...(markPointOpt ? { markPoint: markPointOpt } : {}),
  }
}

export function buildThresholdVisualMap(ctx: LineContext) {
  const { threshold, series } = ctx.params
  if (!threshold) return undefined
  const values = series[0].data.map(valueOf).filter(Number.isFinite)
  const dataMin = values.length ? Math.min(...values) : threshold.value
  const dataMax = values.length ? Math.max(...values) : threshold.value
  const lo = Math.min(dataMin, threshold.value)
  const hi = Math.max(dataMax, threshold.value)
  return {
    show: false,
    type: 'piecewise' as const,
    seriesIndex: 0,
    min: lo,
    max: hi,
    pieces: [
      {
        gte: threshold.value,
        lte: hi,
        color:
          resolveVariantOrColor(threshold.above) ?? resolveVariant('success'),
      },
      {
        gte: lo,
        lt: threshold.value,
        color:
          resolveVariantOrColor(threshold.below) ??
          resolveVariant('destructive'),
      },
    ],
  }
}
