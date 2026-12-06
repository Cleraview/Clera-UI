import type { ScatterSeries, ScatterGrid } from '../types'

const PANEL_PX = 260
const PANEL_GAP_Y_PX = 56
const PANEL_TOP_TITLE_PX = 44
const PANEL_TOP_PX = 16
const PANEL_BOTTOM_PX = 28
const PANEL_MOBILE_BREAKPOINT = 640
const PANEL_OUTER_X = 6
const PANEL_GAP_X = 9

export function panelCountOf(series: ScatterSeries[]): number {
  const indices = series
    .map(s => s.gridIndex)
    .filter((v): v is number => v !== undefined)
  return indices.length ? Math.max(...indices) + 1 : 0
}

export function computePanelLayout(
  panelCount: number,
  columns: number,
  width: number,
  hasTitle: boolean
): { grids: ScatterGrid[]; height: number } {
  const effCols =
    width > 0 && width < PANEL_MOBILE_BREAKPOINT ? 1 : Math.max(1, columns)
  const rows = Math.ceil(panelCount / effCols)
  const topPx = hasTitle ? PANEL_TOP_TITLE_PX : PANEL_TOP_PX
  const height =
    topPx + rows * PANEL_PX + (rows - 1) * PANEL_GAP_Y_PX + PANEL_BOTTOM_PX
  const panelW =
    (100 - 2 * PANEL_OUTER_X - (effCols - 1) * PANEL_GAP_X) / effCols
  const grids = Array.from({ length: panelCount }, (_, p) => {
    const col = p % effCols
    const row = Math.floor(p / effCols)
    const top = topPx + row * (PANEL_PX + PANEL_GAP_Y_PX)
    return {
      left: `${PANEL_OUTER_X + col * (panelW + PANEL_GAP_X)}%`,
      top: `${(top / height) * 100}%`,
      width: `${panelW}%`,
      height: `${(PANEL_PX / height) * 100}%`,
    }
  })
  return { grids, height }
}
