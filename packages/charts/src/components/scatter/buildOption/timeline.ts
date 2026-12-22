import type { EChartsCoreOption } from 'echarts/core'
import {
  readThemeColors,
  resolveVariant,
  resolveCategoricalPalette,
  prefersReducedMotion,
  buildItemHighlight,
  withAlpha,
  buildTooltipChrome,
} from '@charts/utils'
import type { ThemeColors } from '@charts/utils'
import type { ScatterXAxis, ScatterYAxis, ScatterStep } from '../types'
import type { BuildScatterOptionParams } from './params'

type BoundaryApi = {
  coord: (v: number[]) => number[]
  size: (v: number[]) => number[]
  value: (i: number) => number
}

const renderBoundary =
  (theme: ThemeColors) => (_params: unknown, api: BoundaryApi) => {
    const center = api.coord([api.value(0), api.value(1)])
    const size = api.size([api.value(2), api.value(2)])
    return {
      type: 'ellipse' as const,
      shape: { cx: center[0], cy: center[1], rx: size[0], ry: size[1] },
      style: {
        fill: 'transparent',
        stroke: withAlpha(theme.border, 0.6),
        lineDash: [4, 4],
        lineWidth: 2,
      },
    }
  }

function buildFrames(
  params: BuildScatterOptionParams,
  steps: ScatterStep[],
  theme: ThemeColors
) {
  const categorical = resolveCategoricalPalette()
  const clusterColor = (clusterIndex: number) =>
    clusterIndex === 0
      ? resolveVariant('neutral')
      : categorical[(clusterIndex - 1) % categorical.length]
  const maxSeries = steps.reduce((m, s) => Math.max(m, s.series.length), 0)
  const boundary = renderBoundary(theme)

  return steps.map(step => ({
    series: [
      ...Array.from({ length: maxSeries }, (_, i) => {
        const s = step.series[i]
        const color = s?.color ?? clusterColor(i)
        return {
          name: s?.name ?? `Cluster ${i + 1}`,
          type: 'scatter' as const,
          data: s?.data ?? [],
          symbolSize: s?.symbolSize ?? params.symbolSize,
          itemStyle: { color, borderColor: theme.subtle, borderWidth: 1 },
          ...buildItemHighlight(color, params.highlightOnHover),
        }
      }),
      {
        type: 'custom' as const,
        silent: true,
        renderItem: boundary,
        data: step.boundary
          ? [
              [
                step.boundary.center[0],
                step.boundary.center[1],
                step.boundary.radius,
              ],
            ]
          : [],
      },
    ],
  }))
}

export function buildTimelineOption(params: BuildScatterOptionParams) {
  const { steps = [], title, gridLines, formatValue } = params
  const theme = readThemeColors()

  const baseAxis = (axis: ScatterXAxis | ScatterYAxis | undefined) => ({
    type: 'value' as const,
    scale: true,
    name: axis?.name,
    nameTextStyle: { color: theme.text },
    axisLabel: {
      color: theme.subtle,
      fontSize: 11,
      formatter: axis?.format ?? formatValue,
    },
    axisLine: { lineStyle: { color: theme.border } },
    splitLine: {
      show: gridLines,
      lineStyle: { color: theme.border, type: 'dashed' as const },
    },
  })

  return {
    timeline: {
      orient: 'vertical' as const,
      right: 40,
      top: title ? 44 : 20,
      bottom: 20,
      width: 8,
      inverse: true,
      autoPlay: params.autoPlay,
      playInterval: params.playInterval,
      symbol: 'none' as const,
      label: {
        position: 12,
        formatter: (i: number) => steps[i]?.label ?? `step ${i}`,
        color: theme.subtle,
      },
      lineStyle: { color: theme.border },
      checkpointStyle: { color: resolveVariant('primary') },
      controlStyle: { color: theme.subtle, borderColor: theme.border },
      emphasis: {
        controlStyle: { color: theme.text, borderColor: theme.text },
      },
      data: steps.map((_, i) => i),
    },
    baseOption: {
      animation: params.animate && !prefersReducedMotion(),
      animationDurationUpdate: 700,
      ...(title
        ? {
            title: {
              text: title,
              left: 'center' as const,
              top: 0,
              textStyle: { color: theme.text },
            },
          }
        : {}),
      grid: {
        left: 12,
        right: 76,
        top: title ? 40 : 12,
        bottom: 24,
        containLabel: true,
      },
      xAxis: baseAxis(params.xAxis),
      yAxis: baseAxis(params.yAxis),
      tooltip: {
        show: params.showTooltip,
        trigger: 'item' as const,
        ...buildTooltipChrome(theme),
        formatter: (p: { seriesName: string; value: [number, number] }) =>
          `${p.seriesName}<br/>(${formatValue(p.value[0])}, ${formatValue(p.value[1])})`,
      },
    },
    options: buildFrames(params, steps, theme),
  } as EChartsCoreOption
}
