import { resolveAxisName, largestReserveOnSide } from '@charts/utils'
import type { AxisNamePlacement } from '@charts/utils'
import type { BarContext } from './context'

function applyName<T extends { nameTextStyle?: Record<string, unknown> }>(
  axis: T,
  p: AxisNamePlacement | undefined
) {
  return p
    ? {
        ...axis,
        nameLocation: p.nameLocation,
        nameRotate: p.nameRotate,
        nameGap: p.nameGap,
        nameTextStyle: { ...axis.nameTextStyle, ...p.nameTextStyle },
      }
    : axis
}

export function buildBarAxes(
  ctx: BarContext,
  cats: string[],
  showHSlider: boolean
) {
  const { params, theme, valueCfg, catCfg, valueAxisName, categoryAxisName } =
    ctx
  const {
    isHorizontal,
    showValueAxis,
    gridLines,
    max,
    min,
    axisBreaks,
    axisBreakExpandable,
    axisLabelRotate,
    xAxisLabel,
    yAxis,
  } = params
  const valueAxisPosition = yAxis?.side ?? 'left'

  const valueAxis = {
    type: 'value' as const,
    max: ctx.percent ? 100 : (valueCfg?.max ?? max),
    min: ctx.percent ? 0 : (valueCfg?.min ?? min),
    inverse: valueCfg?.inverse,
    name: valueAxisName,
    position: isHorizontal ? undefined : valueAxisPosition,
    nameTextStyle: {
      color: theme.subtle,
      fontSize: 11,
      align: 'right' as const,
      padding: [0, 8, 0, 0] as [number, number, number, number],
    },
    splitLine: {
      show: gridLines ?? showValueAxis,
      lineStyle: { color: theme.border, type: 'dashed' as const },
    },
    axisLabel: showValueAxis
      ? {
          color: theme.text,
          fontSize: 12,
          formatter: (value: number) => ctx.valueFormat(value),
        }
      : { show: false },
    axisTick: { show: false },
    axisLine: { show: false },
    breaks: axisBreaks.length ? axisBreaks : undefined,
    breakArea: axisBreaks.length
      ? {
          show: true,
          expandOnClick: axisBreakExpandable,
          zigzagZ: 200,
          itemStyle: {
            color: theme.surface,
            borderColor: theme.subtle,
            borderType: 'dashed' as const,
            borderWidth: 1,
            opacity: 1,
          },
        }
      : undefined,
  }

  const categoryAxis = {
    type: 'category' as const,
    data: isHorizontal ? [...cats].reverse() : cats,
    name: categoryAxisName,
    nameTextStyle: { color: theme.subtle, fontSize: 11 },
    axisLine: { show: showValueAxis, lineStyle: { color: theme.border } },
    axisTick: { show: false },
    axisLabel: {
      color: theme.text,
      fontSize: 12,
      rotate: axisLabelRotate,
      hideOverlap: true,
    },
  }

  const valueNameWidth =
    !isHorizontal && valueAxisName
      ? Math.min(168, Math.ceil(valueAxisName.length * 6.5) + 14)
      : 0

  const valuePlacement = valueAxisName
    ? resolveAxisName(valueCfg?.position ?? 'top', {
        orientation: isHorizontal ? 'horizontal' : 'vertical',
        side: valueAxisPosition,
        inverse: valueCfg?.inverse,
        rotation: valueCfg?.orientation,
        nameWidth: valueNameWidth || undefined,
        labelExtent: isHorizontal ? 22 + (showHSlider ? 30 : 0) : 44,
      })
    : undefined

  const catPlacement = categoryAxisName
    ? resolveAxisName(catCfg?.position ?? 'right', {
        orientation: isHorizontal ? 'vertical' : 'horizontal',
        rotation: catCfg?.orientation,
        labelExtent: isHorizontal
          ? 56
          : 22 + (showHSlider ? 30 : 0) + (axisLabelRotate ? 12 : 0),
      })
    : undefined

  const valueAxisNamed = applyName(valueAxis, valuePlacement)
  const categoryAxisNamed = applyName(categoryAxis, catPlacement)
  const xAxisBase = isHorizontal ? valueAxisNamed : categoryAxisNamed
  const yAxisBase = isHorizontal ? categoryAxisNamed : valueAxisNamed

  return {
    xAxis: xAxisLabel
      ? { ...xAxisBase, axisLabel: { ...xAxisBase.axisLabel, ...xAxisLabel } }
      : xAxisBase,
    yAxis: yAxisBase,
    valueNameWidth,
    reserveFor: (side: AxisNamePlacement['reserveSide']) =>
      largestReserveOnSide(side, [valuePlacement, catPlacement]),
  }
}
