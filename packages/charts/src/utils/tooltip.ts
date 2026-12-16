import type { ThemeColors } from './theme'

export type TooltipDensity = 'item' | 'axis'

export function buildTooltipChrome(
  theme: ThemeColors,
  density: TooltipDensity = 'item'
) {
  return {
    backgroundColor: theme.tooltip,
    borderColor: theme.tooltip,
    borderWidth: 0,
    padding: (density === 'axis' ? [6, 10] : [4, 8]) as [number, number],
    textStyle: { color: theme.inverse, fontSize: 11 },
    extraCssText:
      'border-radius:6px;box-shadow:0 4px 6px -1px rgba(0,0,0,0.1),0 2px 4px -2px rgba(0,0,0,0.1);',
  }
}

export function buildAxisPointerLabel(theme: ThemeColors) {
  return {
    backgroundColor: theme.tooltip,
    color: theme.inverse,
    borderColor: theme.tooltip,
    borderWidth: 0,
    shadowBlur: 0,
    fontSize: 11,
  }
}

export function buildCrossAxisPointer(theme: ThemeColors) {
  return {
    type: 'cross' as const,
    crossStyle: { color: theme.subtle, type: 'dashed' as const },
    lineStyle: { color: theme.subtle, type: 'dashed' as const },
  }
}

export interface AxisTooltipRow {
  marker?: string
  seriesName?: string
}

export function formatAxisTooltip<T extends AxisTooltipRow>(
  head: string,
  rows: T[],
  formatRow: (row: T) => string
): string {
  const body = rows
    .map(row => `${row.marker ?? ''}${row.seriesName}: ${formatRow(row)}`)
    .join('<br/>')
  return `${head}<br/>${body}`
}
