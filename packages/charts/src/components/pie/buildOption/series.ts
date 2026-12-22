import { lighten, resolveSeriesColor } from '@charts/utils'
import {
  contrastText,
  buildSliceLabel,
  buildDetailLabel,
  buildRichLabel,
} from './labels'
import type { PieDatum, PieSeries, PieLabelPosition } from '../types'
import type { PieContext } from './context'

function buildSliceData(
  ctx: PieContext,
  s: PieSeries,
  seriesIndex: number,
  opts: {
    position: PieLabelPosition
    clickReveal: boolean
    restShow: boolean
  }
) {
  const { params, stacked } = ctx
  const { position, clickReveal, restShow } = opts
  const sequence =
    params.palette === 'brand' ? ctx.brandRamp(s.data.length) : ctx.categorical

  const labelPatchFor = (d: PieDatum, color: string) =>
    stacked
      ? { label: { color: contrastText(color) } }
      : d.richLabel
        ? { label: buildRichLabel(ctx, d.richLabel, restShow) }
        : d.detail
          ? { label: buildDetailLabel(ctx, d.detail, restShow) }
          : position === 'inside'
            ? { label: { color: contrastText(color) } }
            : {}

  return s.data.map((d, i) => {
    const color = resolveSeriesColor(d, sequence[i % sequence.length])
    const isRevealed =
      clickReveal &&
      params.revealedIndex?.seriesIndex === seriesIndex &&
      params.revealedIndex?.dataIndex === i
    const labelPatch: { label?: Record<string, unknown> } = labelPatchFor(
      d,
      color
    )
    return {
      name: d.label,
      value: d.value,
      ...(d.selected !== undefined ? { selected: d.selected } : {}),
      itemStyle: { color },
      emphasis: {
        itemStyle: { color: lighten(color) },
        ...(!stacked && !clickReveal && (d.detail || d.richLabel)
          ? { label: { show: true } }
          : {}),
      },
      ...(clickReveal
        ? {
            label: { ...(labelPatch.label ?? {}), show: isRevealed },
            labelLine: { show: isRevealed },
          }
        : labelPatch),
    }
  })
}

export function buildPieSeries(ctx: PieContext) {
  const { params, theme, stacked } = ctx
  const { geo, calendar, center, labelOnHover, highlightOnHover } = params

  return ctx.seriesInput.map((s, seriesIndex) => {
    const position = stacked
      ? 'inside'
      : (s.labelPosition ?? params.labelPosition)
    const showLabels = s.showLabels ?? params.showLabels
    const showLabelLine = s.showLabelLine ?? params.showLabelLine
    const padAngle = s.padAngle ?? params.padAngle
    const borderRadius = s.borderRadius ?? params.borderRadius
    const endAngle = s.endAngle ?? params.endAngle
    const separated = borderRadius > 0 || padAngle > 0
    const clickReveal = params.labelOnClick && !stacked
    const restShow = clickReveal ? false : showLabels
    const revealOnHover = !restShow && labelOnHover && position === 'outside'
    const hasCard =
      Boolean(s.richLabel) || s.data.some(d => d.detail || d.richLabel)

    return {
      name: s.name,
      type: 'pie' as const,
      ...(geo ? { coordinateSystem: 'geo' as const, geoIndex: 0 } : {}),
      ...(calendar
        ? { coordinateSystem: 'calendar' as const, calendarIndex: 0 }
        : {}),
      radius: ctx.resolveRadius(
        s.innerRadius ?? params.innerRadius,
        s.outerRadius ?? params.outerRadius
      ),
      center: calendar
        ? s.date
        : (s.center ?? center ?? (geo ? undefined : ctx.defaultCenter())),
      startAngle: s.startAngle ?? params.startAngle,
      ...(endAngle !== undefined ? { endAngle } : {}),
      padAngle,
      roseType: (s.roseType ?? params.roseType) || undefined,
      selectedMode:
        s.selectedMode ??
        (clickReveal ? ('single' as const) : params.selectedMode),
      avoidLabelOverlap: true,
      label:
        !stacked && s.richLabel
          ? buildRichLabel(ctx, s.richLabel, restShow)
          : buildSliceLabel(
              ctx,
              position,
              s.labelAlignTo ?? params.labelAlignTo,
              restShow
            ),
      labelLine: {
        show:
          (showLabelLine && position === 'outside' && restShow) ||
          (revealOnHover && showLabelLine),
        length: s.labelLineLength ?? (hasCard ? 26 : 12),
        length2: hasCard ? 10 : 6,
        smooth: true,
        lineStyle: { color: theme.subtle },
      },
      itemStyle: {
        borderRadius,
        borderColor: separated ? theme.surface : undefined,
        borderWidth: separated ? 2 : 0,
      },
      emphasis: {
        scale: true,
        scaleSize: 6,
        focus: highlightOnHover ? ('self' as const) : undefined,
        blurScope: highlightOnHover ? ('series' as const) : undefined,
        label: clickReveal
          ? undefined
          : showLabels
            ? { fontWeight: 'bold' as const }
            : labelOnHover
              ? { show: true }
              : undefined,
        labelLine: revealOnHover && showLabelLine ? { show: true } : undefined,
      },
      data: buildSliceData(ctx, s, seriesIndex, {
        position,
        clickReveal,
        restShow,
      }),
    }
  })
}
