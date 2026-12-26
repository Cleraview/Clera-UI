import {
  INSIDE_ZOOM_BEHAVIOR,
  buildTooltipChrome,
  buildAxisPointerLabel,
  buildCrossAxisPointer,
  formatAxisTooltip,
  valueOf,
} from '@charts/utils'
import type { LineContext } from './context'

export function buildLineDataZoom(ctx: LineContext) {
  const { zoom, sparkline, zoomSlider, zoomWindow } = ctx.params
  if (!zoom || sparkline) return undefined

  const minSpan = Math.min(100, Math.max(2, (4 / ctx.maxLen) * 100))
  const window = zoomWindow ? { start: zoomWindow[0], end: zoomWindow[1] } : {}

  return [
    {
      type: 'inside' as const,
      xAxisIndex: 0,
      minSpan,
      ...window,
      ...INSIDE_ZOOM_BEHAVIOR,
    },
    ...(zoomSlider
      ? [
          {
            type: 'slider' as const,
            xAxisIndex: 0,
            minSpan,
            ...window,
            height: 18,
            bottom: 8,
            left: 8,
            right: 8,
            brushSelect: false,
          },
        ]
      : []),
  ]
}

export function buildLineToolbox(ctx: LineContext) {
  const { params, theme } = ctx
  if (!params.toolbox || params.sparkline) return undefined
  return {
    right: 12,
    top: 6,
    itemSize: 14,
    itemGap: 8,
    iconStyle: { borderColor: theme.subtle },
    emphasis: { iconStyle: { borderColor: theme.text } },
    feature: {
      dataZoom: { yAxisIndex: 'none' as const },
      restore: {},
      saveAsImage: { backgroundColor: theme.surface, pixelRatio: 2 },
    },
  }
}

type AxisTooltipParam = {
  axisValue?: string | number
  axisValueLabel?: string
  seriesName?: string
  value: number | unknown[]
  marker?: string
}

type ItemTooltipParam = {
  name?: string
  seriesName?: string
  value: number | unknown[]
  marker?: string
  data?: unknown
}

export function buildLineTooltip(ctx: LineContext) {
  const { params, theme, fmtX, fmtFor, multi } = ctx
  const { showTooltip, sparkline, tooltipTrigger, formatValue } = params
  const isAxis = tooltipTrigger === 'axis'

  const axisFormatter = (args: AxisTooltipParam[]) => {
    const arr = Array.isArray(args) ? args : [args]
    const head = fmtX(arr[0]?.axisValue ?? arr[0]?.axisValueLabel ?? '')
    return formatAxisTooltip(head, arr, p =>
      fmtFor(p.seriesName)(valueOf(p.value))
    )
  }

  const itemFormatter = (p: ItemTooltipParam) => {
    const item = Array.isArray(p) ? p[0] : p
    const x = Array.isArray(item.value)
      ? fmtX(item.value[0] as string | number)
      : (item.name ?? '')
    const head = multi && item.seriesName ? `${x} · ${item.seriesName}` : x
    return `${item.marker ?? ''}${head}: ${fmtFor(item.seriesName)(valueOf(item.value))}`
  }

  return {
    show: showTooltip && !sparkline,
    trigger: tooltipTrigger,
    axisPointer: isAxis
      ? {
          ...buildCrossAxisPointer(theme),
          triggerEmphasis: false,
          label: {
            ...buildAxisPointerLabel(theme),
            formatter: (p: { axisDimension?: string; value: number }) =>
              p.axisDimension === 'y'
                ? formatValue(Math.round(p.value))
                : fmtX(p.value),
          },
        }
      : undefined,
    ...buildTooltipChrome(theme, 'axis'),
    formatter: isAxis ? axisFormatter : itemFormatter,
  }
}
