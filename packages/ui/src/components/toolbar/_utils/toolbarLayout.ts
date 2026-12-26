import type {
  ToolbarOrientation,
  ToolbarPlacement,
} from '@/components/toolbar/types'

type TooltipSide = 'top' | 'right' | 'bottom' | 'left'

const SIDE_PLACEMENTS: ToolbarPlacement[] = ['left', 'right']

const TOP_PLACEMENTS: ToolbarPlacement[] = [
  'top-start',
  'top-center',
  'top-end',
]

export const resolveOrientation = (
  placement: ToolbarPlacement,
  orientation?: ToolbarOrientation
): ToolbarOrientation => {
  if (SIDE_PLACEMENTS.includes(placement)) return 'vertical'
  return orientation ?? 'horizontal'
}

export const resolveTooltipSide = (
  placement: ToolbarPlacement,
  orientation: ToolbarOrientation
): TooltipSide => {
  if (placement === 'left') return 'right'
  if (placement === 'right') return 'left'
  if (TOP_PLACEMENTS.includes(placement)) return 'bottom'
  if (orientation === 'vertical') return 'right'
  return 'top'
}
