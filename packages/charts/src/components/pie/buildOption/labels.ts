import type {
  PieDetail,
  PieCustomLabel,
  PieLabelPosition,
  PieLabelAlignTo,
} from '../types'
import type { PieContext } from './context'
import type { SliceParams } from './params'

export function contrastText(fill: string) {
  const m = fill.match(/[\d.]+/g)
  if (!m || m.length < 3) return 'rgb(250, 250, 250)'
  const [r, g, b] = m.map(Number)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.6 ? 'rgb(23, 23, 23)' : 'rgb(250, 250, 250)'
}

export function buildSliceLabel(
  ctx: PieContext,
  position: PieLabelPosition,
  alignTo: PieLabelAlignTo,
  show: boolean
) {
  const { theme, params, calendarLayout } = ctx
  const { labelFormatter } = params
  return {
    show,
    position,
    overflow: (position === 'inside' ? 'none' : 'truncate') as
      | 'none'
      | 'truncate',
    color: position === 'inside' ? theme.inverse : theme.text,
    fontSize: params.calendar ? calendarLayout.sliceFont : 12,
    ...(position === 'outside' && alignTo !== 'none'
      ? {
          alignTo,
          edgeDistance: alignTo === 'edge' ? '12%' : undefined,
          bleedMargin: 6,
        }
      : {}),
    formatter: (p: SliceParams) =>
      labelFormatter
        ? labelFormatter({ name: p.name, value: p.value, percent: p.percent })
        : p.name,
  }
}

function detailColumns(compact: boolean, last: number) {
  const colGap = compact ? 8 : 12
  return {
    pad: (i: number) => (i === last ? [0, 0, 0, 0] : [0, colGap, 0, 0]),
    width: (i: number) => {
      if (i === 0) return compact ? 44 : 54
      if (i === last) return compact ? 40 : 50
      return compact ? 50 : 64
    },
    align: (i: number): 'left' | 'right' => (i === last ? 'right' : 'left'),
  }
}

export function buildDetailLabel(
  ctx: PieContext,
  detail: PieDetail,
  show: boolean
) {
  const { theme, compact } = ctx
  const { title, columns, rows } = detail
  const last = columns.length - 1
  const cellFontSize = compact ? 10 : 11
  const col = detailColumns(compact, last)

  const header = columns.map((c, i) => `{h${i}|${c}}`).join('')
  const rowLines = rows.map((row, ri) => {
    const first = row.icon ? `{ic${ri}|}` : `{lbl|${row.label ?? ''}}`
    const rest = row.cells.map((cell, ci) => `{c${ci + 1}|${cell}}`).join('')
    return first + rest
  })

  const rich: Record<string, unknown> = {
    title: {
      color: theme.text,
      align: 'center',
      fontWeight: 700,
      fontSize: compact ? 11 : 12,
      height: compact ? 18 : 22,
      padding: [0, 0, compact ? 5 : 6, 0],
    },
    hr: {
      borderColor: theme.border,
      width: '100%',
      borderWidth: 0.5,
      height: 0,
    },
    lbl: {
      color: theme.text,
      width: col.width(0),
      align: 'left',
      fontSize: cellFontSize,
      padding: col.pad(0),
    },
  }
  columns.forEach((_, i) => {
    rich[`h${i}`] = {
      color: theme.subtle,
      width: col.width(i),
      align: i === 0 ? 'left' : col.align(i),
      height: compact ? 18 : 22,
      fontSize: cellFontSize,
      padding: col.pad(i),
    }
  })
  for (let i = 1; i <= last; i++) {
    rich[`c${i}`] = {
      color: theme.text,
      width: col.width(i),
      align: col.align(i),
      fontSize: cellFontSize,
      padding: col.pad(i),
    }
  }
  rows.forEach((row, ri) => {
    if (row.icon) {
      rich[`ic${ri}`] = {
        height: compact ? 16 : 20,
        width: col.width(0),
        align: 'left',
        padding: col.pad(0),
        backgroundColor: { image: row.icon },
      }
    }
  })

  return {
    show,
    position: 'outside' as const,
    formatter: [`{title|${title ?? '{b}'}}`, header, '{hr|}', ...rowLines].join(
      '\n'
    ),
    backgroundColor: theme.sunken,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 6,
    padding: detail.padding ?? (compact ? [6, 8, 6, 8] : [8, 10, 8, 10]),
    rich,
  }
}

export function buildRichLabel(
  ctx: PieContext,
  label: PieCustomLabel,
  show: boolean
) {
  const { theme } = ctx
  const { formatter, rich, ...rest } = label
  const themedRich =
    rich && 'hr' in rich
      ? {
          ...rich,
          hr: {
            ...(rich.hr as Record<string, unknown>),
            borderColor: theme.border,
          },
        }
      : rich
  return {
    show,
    position: 'outside' as const,
    color: theme.text,
    backgroundColor: theme.sunken,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 6,
    padding: [6, 8, 6, 8] as [number, number, number, number],
    ...rest,
    ...(themedRich ? { rich: themedRich } : {}),
    formatter: Array.isArray(formatter) ? formatter.join('\n') : formatter,
  }
}
