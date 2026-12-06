import type { ThemeColors } from './theme'

export type TooltipDensity = 'item' | 'axis'

export function buildTooltipChrome(
  theme: ThemeColors,
  density: TooltipDensity = 'item'
) {
  return {
    backgroundColor: theme.surface,
    borderColor: theme.border,
    borderWidth: 1,
    padding: (density === 'axis' ? [6, 10] : [4, 8]) as [number, number],
    textStyle: { color: theme.text, fontSize: 11 },
    extraCssText: 'border-radius:6px;box-shadow:0 2px 8px rgba(0,0,0,0.08);',
  }
}

export function buildAxisPointerLabel(theme: ThemeColors) {
  return {
    backgroundColor: theme.surface,
    color: theme.text,
    borderColor: theme.border,
    borderWidth: 1,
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
