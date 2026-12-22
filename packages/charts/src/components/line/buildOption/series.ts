import {
  lighten,
  buildLineHighlight,
  gradientFill,
  curveProps,
} from '@charts/utils'
import { buildLineAnnotations } from './annotations'
import type { LineContext } from './context'

export function buildLineSeries(ctx: LineContext) {
  const { params, theme, seriesColors, seriesAxisIndex } = ctx
  const {
    series,
    area,
    curve,
    showSymbol,
    symbolSize,
    lineWidth,
    connectNulls,
    threshold,
    highlightOnHover,
  } = params

  return series.map((s, i) => {
    const color = seriesColors[i]
    const hover = lighten(color)
    const areaMode = s.area ?? area
    const width = s.width ?? lineWidth

    const isThreshold = Boolean(threshold) && i === 0
    const shape = isThreshold
      ? { smooth: false as const }
      : curveProps(s.curve ?? curve)

    const isGradient = areaMode === 'gradient'
    const fill = areaMode
      ? isGradient
        ? { color: gradientFill(color), opacity: 1 }
        : { color, opacity: 0.15 }
      : undefined

    return {
      name: s.name,
      type: 'line' as const,
      data: s.data,
      stack: s.stack,
      yAxisIndex: seriesAxisIndex(s.yAxis),
      ...shape,
      connectNulls,
      showSymbol: s.showSymbol ?? showSymbol,
      symbol: 'circle' as const,
      symbolSize,
      ...(s.data.length > 200 && !isThreshold
        ? { sampling: 'lttb' as const }
        : {}),
      lineStyle: {
        color,
        width,
        type: s.dashed ? ('dashed' as const) : ('solid' as const),
      },
      itemStyle: { color, borderColor: theme.surface, borderWidth: 1.5 },
      ...buildLineHighlight(color, {
        width,
        enabled: highlightOnHover,
        disabled: isThreshold,
        area: fill
          ? {
              emphasis: isGradient ? fill : { color: hover, opacity: 0.25 },
              blurOpacity: 0.06,
            }
          : undefined,
      }),
      ...(fill ? { areaStyle: fill } : {}),
      ...(i === 0 ? buildLineAnnotations(ctx) : {}),
    }
  })
}
