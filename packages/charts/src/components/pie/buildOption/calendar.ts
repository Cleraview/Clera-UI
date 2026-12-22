import type { ThemeColors } from '@charts/utils'
import type { PieCalendar } from '../types'
import type { BuildPieOptionParams } from './params'

const DAY_MS = 86400000

function calendarBounds(range: string | [string, string]): [number, number] {
  if (Array.isArray(range)) return [Date.parse(range[0]), Date.parse(range[1])]
  if (/^\d{4}-\d{2}$/.test(range)) {
    const [y, m] = range.split('-').map(Number)
    return [Date.UTC(y, m - 1, 1), Date.UTC(y, m, 0)]
  }
  if (/^\d{4}$/.test(range))
    return [Date.UTC(Number(range), 0, 1), Date.UTC(Number(range), 11, 31)]
  const t = Date.parse(range)
  return [t, t]
}

function calendarWeeks(
  range: string | [string, string],
  firstDay: number
): number {
  const [start, end] = calendarBounds(range)
  if (Number.isNaN(start) || Number.isNaN(end)) return 6
  const numDays = Math.round((end - start) / DAY_MS) + 1
  const offset = (new Date(start).getUTCDay() - firstDay + 7) % 7
  return Math.max(1, Math.ceil((offset + numDays) / 7))
}

function datesInRange(range: string | [string, string]): string[] {
  const [start, end] = calendarBounds(range)
  if (Number.isNaN(start) || Number.isNaN(end)) return []
  const pad = (n: number) => String(n).padStart(2, '0')
  const out: string[] = []
  for (let t = start; t <= end; t += DAY_MS) {
    const d = new Date(t)
    out.push(
      `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`
    )
  }
  return out
}

export interface LegendSpace {
  legendShown: boolean
  legendSideWidth: number
}

export function computeCalendarLayout(
  params: BuildPieOptionParams,
  { legendShown, legendSideWidth }: LegendSpace
) {
  const { calendar, legendPosition } = params
  const width = params.width ?? 0
  const height = params.height ?? 0
  const legendOn = (side: typeof legendPosition) =>
    legendShown && legendPosition === side
  const legendBand = 44

  const vertical = (calendar?.orient ?? 'horizontal') === 'vertical'
  const weeks = calendar
    ? calendarWeeks(calendar.range, calendar.firstDay ?? 1)
    : 1
  const cols = vertical ? 7 : weeks
  const rows = vertical ? weeks : 7

  const inset = calendar
    ? {
        top: (legendOn('top') ? legendBand : 8) + (vertical ? 26 : 0),
        bottom: legendOn('bottom') ? legendBand : 8,
        left: (legendOn('left') ? legendSideWidth : 0) + (vertical ? 8 : 40),
        right: (legendOn('right') ? legendSideWidth : 0) + 8,
      }
    : { top: 8, bottom: 8, left: 8, right: 8 }

  const availW = width - inset.left - inset.right
  const availH =
    (height > 0 ? height : Number.POSITIVE_INFINITY) - inset.top - inset.bottom

  const explicitCell = calendar?.cellSize
  const fitted = Math.max(
    24,
    Math.floor(Math.min(availW / cols, availH / rows))
  )
  const cellSize: [number, number] = Array.isArray(explicitCell)
    ? explicitCell
    : explicitCell !== undefined
      ? [explicitCell, explicitCell]
      : calendar && width > 0
        ? [fitted, fitted]
        : [72, 72]

  const gridW = cellSize[0] * cols
  const gridH = cellSize[1] * rows
  const left = inset.left + (width > 0 ? Math.max(0, (availW - gridW) / 2) : 0)
  const top = legendOn('top')
    ? inset.top
    : legendOn('bottom') && Number.isFinite(availH)
      ? Math.max(inset.top, height - inset.bottom - gridH)
      : inset.top +
        (Number.isFinite(availH) ? Math.max(0, (availH - gridH) / 2) : 0)

  const cell = Math.min(cellSize[0], cellSize[1])
  return {
    cellSize,
    left,
    top,
    cell,
    sliceFont: Math.max(7, Math.min(12, Math.round(cell * 0.14))),
    dayFont: Math.max(8, Math.min(13, Math.round(cell * 0.16))),
    dayInset: Math.max(6, Math.round(cell * 0.14)),
  }
}

export type CalendarLayout = ReturnType<typeof computeCalendarLayout>

export function buildCalendarComponent(
  calendar: PieCalendar,
  layout: CalendarLayout,
  theme: ThemeColors
) {
  return {
    range: calendar.range,
    cellSize: layout.cellSize,
    orient: calendar.orient ?? 'horizontal',
    top: calendar.top ?? Math.round(layout.top),
    left: calendar.left ?? Math.round(layout.left),
    ...(calendar.bottom !== undefined ? { bottom: calendar.bottom } : {}),
    ...(calendar.right !== undefined ? { right: calendar.right } : {}),
    itemStyle: {
      color: calendar.cellColor ?? theme.surface,
      borderColor: calendar.borderColor ?? theme.border,
      borderWidth: 1,
    },
    splitLine: {
      lineStyle: { color: calendar.borderColor ?? theme.border },
    },
    dayLabel: {
      margin: 12,
      firstDay: calendar.firstDay ?? 1,
      ...(calendar.dayNames ? { nameMap: calendar.dayNames } : {}),
      color: theme.subtle,
      fontSize: 12,
    },
    monthLabel: {
      show: calendar.showMonthLabel ?? false,
      color: theme.text,
      fontSize: 12,
    },
    yearLabel: { show: calendar.showYearLabel ?? false },
  }
}

export function buildDayNumberSeries(
  calendar: PieCalendar | undefined,
  layout: CalendarLayout,
  theme: ThemeColors
) {
  if (!calendar || calendar.showDayNumbers === false) return []
  const { cellSize, dayInset, dayFont } = layout
  return [
    {
      type: 'scatter' as const,
      coordinateSystem: 'calendar' as const,
      calendarIndex: 0,
      symbolSize: 0,
      silent: true,
      animation: false,
      label: {
        show: true,
        formatter: (p: { data: [string, number, number] }) => String(p.data[2]),
        offset: [-cellSize[0] / 2 + dayInset, -cellSize[1] / 2 + dayInset] as [
          number,
          number,
        ],
        color: theme.subtle,
        fontSize: dayFont,
      },
      data: datesInRange(calendar.range).map(d => [d, 0, Number(d.slice(-2))]),
    },
  ]
}
