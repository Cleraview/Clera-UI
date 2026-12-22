import { lighten, buildItemHighlight, buildLineHighlight } from '@charts/utils'
import type { ComboContext } from './context'

export function buildComboSeries(ctx: ComboContext) {
  const { params, theme, seriesColors, seriesAxisIndex, formatForSeries } = ctx
  const { series, showValues, barRadius, highlightOnHover, summaryPie } = params

  return series.map((s, i) => {
    const color = seriesColors[i]
    const yAxisIndex = seriesAxisIndex(s.yAxis)
    const label = {
      show: showValues,
      position: 'top' as const,
      color: theme.text,
      fontSize: 11,
      textBorderWidth: 0,
      formatter: (p: { value: number }) => formatForSeries(s)(p.value),
    }

    if (s.type === 'bar') {
      return {
        name: s.name,
        type: 'bar',
        yAxisIndex,
        stack: s.stack,
        data: s.data,
        barMaxWidth: 32,
        itemStyle: {
          color,
          borderRadius: [barRadius, barRadius, 0, 0],
        },
        ...buildItemHighlight(color, highlightOnHover, 0.2, true),
        label,
      }
    }

    const hover = lighten(color)
    return {
      name: s.name,
      type: 'line',
      yAxisIndex,
      data: s.data,
      smooth: s.smooth ?? false,
      symbol: 'circle',
      symbolSize: 6,
      showSymbol: true,
      ...(summaryPie ? { triggerLineEvent: true } : {}),
      lineStyle: { color, width: 2 },
      itemStyle: { color, borderColor: theme.surface, borderWidth: 1.5 },
      ...buildLineHighlight(color, {
        width: 2,
        enabled: highlightOnHover,
        alwaysFocusSeries: true,
        area:
          s.type === 'area'
            ? { emphasis: { color: hover, opacity: 0.25 }, blurOpacity: 0.06 }
            : undefined,
      }),
      ...(s.type === 'area' ? { areaStyle: { color, opacity: 0.15 } } : {}),
      label,
    }
  })
}
