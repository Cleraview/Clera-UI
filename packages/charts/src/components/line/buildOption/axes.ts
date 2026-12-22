import {
  resolveAxisName,
  axisNameProps,
  placeValueAxisNames,
  createMultiAxisReserve,
  buildAxisPointerLabel,
} from '@charts/utils'
import type { LineContext } from './context'

export function buildLineAxes(ctx: LineContext, willShowSlider: boolean) {
  const { params, theme, axes, offsets, cats, fmtX } = ctx
  const {
    sparkline,
    xAxis,
    xAxisType,
    axisLabelRotate,
    xAxisLabel,
    showValueAxis,
    gridLines,
  } = params

  const showGrid = !sparkline && (gridLines ?? showValueAxis)
  const placements = placeValueAxisNames(axes, offsets, !sparkline)

  const catName = xAxis?.name
  const catPlacement =
    !sparkline && catName
      ? resolveAxisName(xAxis?.position ?? 'right', {
          orientation: 'horizontal',
          rotation: xAxis?.orientation,
          nameWidth: Math.ceil(catName.length * 6.5),
          labelExtent:
            22 + (willShowSlider ? 30 : 0) + (axisLabelRotate ? 12 : 0),
        })
      : undefined

  const reserveFor = createMultiAxisReserve({
    axes,
    offsets,
    placements,
    categoryPlacement: catPlacement,
    sideGutter: 44,
  })

  const yAxisList = axes.map((a, i) => {
    const p = placements[i]
    const nameStyle: Record<string, unknown> = p
      ? p.nameLocation === 'middle'
        ? p.nameTextStyle
        : a.side === 'right'
          ? { align: 'right', padding: [0, -20, 0, 0] }
          : p.nameTextStyle
      : {}
    return {
      type: 'value' as const,
      position: a.side,
      offset: offsets.get(a.key) ?? 0,
      min: a.min,
      max: a.max,
      inverse: a.inverse,
      scale: true,
      name: sparkline ? undefined : a.name,
      ...axisNameProps(p),
      nameTextStyle: { color: theme.subtle, fontSize: 11, ...nameStyle },
      splitLine: {
        show: i === 0 && showGrid,
        lineStyle: { color: theme.border, type: 'dashed' as const },
      },
      axisLabel:
        sparkline || !showValueAxis
          ? { show: false }
          : {
              color: theme.text,
              fontSize: 12,
              formatter: (value: number) => a.format(value),
            },
      axisTick: { show: false },
      axisLine: { show: false },
      axisPointer: {
        label: {
          ...buildAxisPointerLabel(theme),
          formatter: (pt: { value: number }) => a.format(Math.round(pt.value)),
        },
      },
    }
  })

  const xAxisOption = {
    type: xAxisType,
    ...(xAxisType === 'category' ? { data: cats, boundaryGap: false } : {}),
    name: sparkline ? undefined : catName,
    ...axisNameProps(catPlacement),
    nameTextStyle: {
      color: theme.subtle,
      fontSize: 11,
      ...(catPlacement?.nameTextStyle ?? {}),
    },
    axisLine: { show: !sparkline, lineStyle: { color: theme.border } },
    axisTick: { show: false },
    axisLabel: sparkline
      ? { show: false }
      : {
          color: theme.text,
          fontSize: 12,
          rotate: axisLabelRotate,
          hideOverlap: true,
          formatter:
            xAxisType === 'time' ? (value: number) => fmtX(value) : undefined,
          ...xAxisLabel,
        },
  }

  return {
    xAxis: xAxisOption,
    yAxis: yAxisList.length === 1 ? yAxisList[0] : yAxisList,
    reserveFor,
  }
}
