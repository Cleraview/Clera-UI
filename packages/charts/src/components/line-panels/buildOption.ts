import {
  lighten,
  withAlpha,
  resolveCategoricalPalette,
  prefersReducedMotion,
  readThemeColors,
  buildEmptyOption,
  buildTooltipChrome,
  buildAxisPointerLabel,
  buildCrossAxisPointer,
  formatAxisTooltip,
  resolveSeriesColor,
  curveProps,
  gradientFill,
  valueOf,
} from '@charts/utils'
import type { LinePanel, LineCurve, LineXAxisType } from './types'

export interface BuildLinePanelsOptionParams {
  categories?: (string | number)[]
  xAxisType: LineXAxisType
  panels: LinePanel[]
  area?: boolean | 'gradient'
  curve: LineCurve
  zoom: boolean
  zoomSlider: boolean
  xAxisPerPanel: boolean
  showTooltip: boolean
  axisPointerLabel: boolean
  formatValue: (value: number) => string
  formatX?: (value: string | number) => string
  animate: boolean
  emptyMessage: string
}

export function buildLinePanelsOption(params: BuildLinePanelsOptionParams) {
  const {
    categories,
    xAxisType,
    panels,
    area,
    curve,
    zoom,
    zoomSlider,
    xAxisPerPanel,
    showTooltip,
    axisPointerLabel,
    formatValue,
    formatX,
    animate,
    emptyMessage,
  } = params

  const theme = readThemeColors()
  const {
    text: labelColor,
    subtle,
    border: lineColor,
    surface,
    neutral: neutralBg,
  } = theme

  const hasData = panels.some(p => p.series.some(s => s.data.length > 0))
  if (!panels.length || !hasData) {
    return buildEmptyOption(emptyMessage, theme)
  }

  const categorical = resolveCategoricalPalette()
  const fmtX = formatX ?? ((v: string | number) => String(v))
  const anyGradient = panels.some(p =>
    p.series.some(s => (s.area ?? area) === 'gradient')
  )

  const n = panels.length
  const topPad = 6
  const gap = xAxisPerPanel ? 11 : 7
  const bottomPad = zoom && zoomSlider ? 15 : 6
  const panelH = (100 - topPad - bottomPad - gap * (n - 1)) / n

  const grid: Record<string, unknown>[] = []
  const xAxis: Record<string, unknown>[] = []
  const yAxis: Record<string, unknown>[] = []
  const series: Record<string, unknown>[] = []
  const fmtBySeries: Record<string, (value: number) => string> = {}
  let colorIndex = 0

  panels.forEach((panel, pi) => {
    const isLast = pi === n - 1
    const fmt = panel.formatValue ?? formatValue

    grid.push({
      left: 60,
      right: 24,
      top: `${topPad + pi * (panelH + gap)}%`,
      height: `${panelH}%`,
    })

    xAxis.push({
      type: xAxisType,
      gridIndex: pi,
      position: panel.inverse ? ('top' as const) : undefined,
      ...(xAxisType === 'category'
        ? { data: categories, boundaryGap: false }
        : {}),
      ...(axisPointerLabel ? {} : { axisPointer: { label: { show: false } } }),
      axisLine: { show: true, onZero: false, lineStyle: { color: lineColor } },
      axisTick: { show: false },
      axisLabel:
        xAxisPerPanel || isLast
          ? {
              color: labelColor,
              fontSize: 12,
              hideOverlap: true,
              formatter:
                xAxisType === 'time' ? (v: number) => fmtX(v) : undefined,
            }
          : { show: false },
      splitLine: { show: false },
    })

    yAxis.push({
      type: 'value',
      gridIndex: pi,
      name: panel.label,
      nameTextStyle: { color: subtle, fontSize: 11, align: 'left' },
      nameGap: 10,
      inverse: panel.inverse,
      min: panel.min,
      max: panel.max,
      scale: panel.min == null && panel.max == null,
      axisLabel: {
        color: subtle,
        fontSize: 11,
        formatter: (v: number) => fmt(v),
      },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: {
        show: true,
        lineStyle: { color: lineColor, type: 'dashed' as const },
      },
    })

    panel.series.forEach(s => {
      const color = resolveSeriesColor(
        s,
        categorical[colorIndex % categorical.length]
      )
      colorIndex++
      fmtBySeries[s.name] = fmt

      const areaMode = s.area ?? area
      const isGradient = areaMode === 'gradient'
      const fill = areaMode
        ? isGradient
          ? { color: gradientFill(color), opacity: 1 }
          : { color, opacity: 0.15 }
        : undefined
      const hover = lighten(color)

      series.push({
        name: s.name,
        type: 'line',
        xAxisIndex: pi,
        yAxisIndex: pi,
        data: s.data,
        ...curveProps(s.curve ?? curve),
        showSymbol: s.showSymbol ?? false,
        symbol: 'circle',
        symbolSize: 6,
        ...(s.data.length > 200 ? { sampling: 'lttb' as const } : {}),
        lineStyle: { color, width: 2 },
        itemStyle: { color, borderColor: surface, borderWidth: 1.5 },
        emphasis: {
          focus: 'none' as const,
          lineStyle: { color: hover },
          itemStyle: { color: hover },
          ...(fill
            ? { areaStyle: isGradient ? fill : { color: hover, opacity: 0.25 } }
            : {}),
        },
        ...(fill ? { areaStyle: fill } : {}),
      })
    })
  })

  const allX = panels.map((_, i) => i)
  const dataZoom = zoom
    ? [
        ...(zoomSlider
          ? [
              {
                type: 'slider' as const,
                xAxisIndex: allX,
                left: 60,
                right: 24,
                bottom: 12,
                height: 18,
                borderColor: lineColor,
                fillerColor: withAlpha(subtle, 0.12),
                dataBackground: {
                  lineStyle: { color: lineColor },
                  areaStyle: { color: neutralBg },
                },
                selectedDataBackground: {
                  lineStyle: { color: subtle },
                  areaStyle: { color: withAlpha(subtle, 0.18) },
                },
                textStyle: { color: subtle, fontSize: 10 },
                handleStyle: { color: surface, borderColor: subtle },
                moveHandleStyle: { color: subtle },
              },
            ]
          : []),
        { type: 'inside' as const, xAxisIndex: allX },
      ]
    : undefined

  return {
    animation: animate && !prefersReducedMotion(),
    animationDuration: 600,
    animationEasing: 'cubicOut' as const,
    stateAnimation: {
      duration: anyGradient ? 0 : 300,
      easing: 'cubicOut' as const,
    },
    axisPointer: { link: [{ xAxisIndex: 'all' }] },
    tooltip: showTooltip
      ? {
          trigger: 'axis',
          ...buildTooltipChrome(theme, 'axis'),
          axisPointer: {
            ...buildCrossAxisPointer(theme),
            label: {
              ...buildAxisPointerLabel(theme),
            },
          },
          formatter: (
            args: Array<{
              axisValue?: string | number
              axisValueLabel?: string
              seriesName?: string
              value?: [string | number, number] | number
              marker?: string
            }>
          ) => {
            const arr = Array.isArray(args) ? args : [args]
            const head = fmtX(arr[0]?.axisValue ?? arr[0]?.axisValueLabel ?? '')
            return formatAxisTooltip(head, arr, p =>
              (fmtBySeries[p.seriesName ?? ''] ?? formatValue)(valueOf(p.value))
            )
          },
        }
      : { show: false },
    ...(dataZoom ? { dataZoom } : {}),
    grid,
    xAxis,
    yAxis,
    series,
  }
}
