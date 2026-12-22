import {
  INSIDE_ZOOM_BEHAVIOR,
  buildAxisPointerLabel,
  buildTooltipChrome,
  formatAxisTooltip,
} from '@charts/utils'
import type { BarContext } from './context'

type ZoomDim = 'xAxisIndex' | 'yAxisIndex'

export function buildBarZoom(
  ctx: BarContext,
  catCount: number,
  legendShown: boolean
) {
  const { isHorizontal, zoom, zoomSlider, legendPosition } = ctx.params
  const categoryDim: ZoomDim = isHorizontal ? 'yAxisIndex' : 'xAxisIndex'
  const valueDim: ZoomDim = isHorizontal ? 'xAxisIndex' : 'yAxisIndex'
  const zoomCategory = zoom === true || zoom === 'category' || zoom === 'both'
  const zoomValue = zoom === 'value' || zoom === 'both'
  const zoomDims: ZoomDim[] = [
    ...(zoomCategory ? [categoryDim] : []),
    ...(zoomValue ? [valueDim] : []),
  ]
  const showVSlider = zoomSlider && zoomDims.includes('yAxisIndex')
  const showHSlider = zoomSlider && zoomDims.includes('xAxisIndex')

  const filterModeFor = (dim: ZoomDim) =>
    dim === valueDim ? ('none' as const) : ('filter' as const)
  const categoryMinSpan = Math.max(0.5, (1 / Math.max(catCount, 1)) * 100 * 0.8)
  const minSpanFor = (dim: ZoomDim) => (dim === valueDim ? 2 : categoryMinSpan)

  const makeSlider = (dim: ZoomDim) => ({
    type: 'slider' as const,
    [dim]: 0,
    filterMode: filterModeFor(dim),
    minSpan: minSpanFor(dim),
    ...(dim === 'xAxisIndex'
      ? {
          brushSelect: false,
          bottom: 8,
          height: 16,
          left: 8,
          right: showVSlider ? 30 : 8,
        }
      : {
          width: 14,
          right: 8,
          top: legendShown && legendPosition === 'top' ? 40 : 16,
          bottom: showHSlider ? 34 : 16,
        }),
  })

  const insideDims: ZoomDim[] = [
    ...(zoomCategory ? [categoryDim] : []),
    ...(zoomValue && (!zoomCategory || !zoomSlider) ? [valueDim] : []),
  ]

  const dataZoom = zoomDims.length
    ? [
        ...insideDims.map(dim => ({
          type: 'inside' as const,
          [dim]: 0,
          filterMode: filterModeFor(dim),
          minSpan: minSpanFor(dim),
          ...INSIDE_ZOOM_BEHAVIOR,
        })),
        ...(zoomSlider ? zoomDims.map(makeSlider) : []),
      ]
    : undefined

  return { dataZoom, showVSlider, showHSlider }
}

export function buildBarBrush(ctx: BarContext) {
  const { params, theme } = ctx
  if (!params.selectable) return null
  const brushDim = params.isHorizontal ? 'yAxisIndex' : 'xAxisIndex'
  const brushType = params.isHorizontal ? 'lineY' : 'lineX'
  return {
    toolbox: {
      show: true,
      top: 0,
      right: 8,
      itemSize: 13,
      feature: { brush: { type: [brushType, 'clear'] } },
      iconStyle: { borderColor: theme.subtle },
    },
    brush: {
      [brushDim]: 0,
      brushType,
      brushMode: 'single',
      throttleType: 'debounce',
      throttleDelay: 80,
      brushStyle: {
        borderWidth: 1,
        borderColor: theme.border,
        color: 'rgba(124, 58, 237, 0.12)',
      },
    },
  }
}

type AxisTooltipParam = {
  name?: string
  seriesName?: string
  value: number
  marker?: string
}

type ItemTooltipParam = { name: string; value: number; seriesName?: string }

export function buildBarTooltip(ctx: BarContext) {
  const { params, theme, valueFormat, grouped } = ctx
  const { showTooltip, tooltipTrigger, highlightOnHover, axisPointerLabel } =
    params
  const isAxis = tooltipTrigger === 'axis'

  return {
    show: showTooltip,
    trigger: tooltipTrigger,
    axisPointer: isAxis
      ? {
          type: highlightOnHover ? ('none' as const) : ('shadow' as const),
          triggerEmphasis: false,
          shadowStyle: { color: 'rgba(127, 127, 127, 0.12)' },
          label: { show: axisPointerLabel, ...buildAxisPointerLabel(theme) },
        }
      : undefined,
    ...buildTooltipChrome(theme, tooltipTrigger),
    formatter: isAxis
      ? (args: AxisTooltipParam[]) => {
          const arr = Array.isArray(args) ? args : [args]
          return formatAxisTooltip(arr[0]?.name ?? '', arr, p =>
            valueFormat(p.value)
          )
        }
      : (p: ItemTooltipParam | ItemTooltipParam[]) => {
          const item = Array.isArray(p) ? p[0] : p
          const head =
            grouped && item.seriesName
              ? `${item.name} · ${item.seriesName}`
              : item.name
          return `${head}: ${valueFormat(item.value)}`
        },
  }
}
