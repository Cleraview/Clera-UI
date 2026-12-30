import type {
  AccordionIndicator,
  AccordionIndicatorPosition,
  AccordionIndicatorRender,
  AccordionIndicatorShape,
} from '@/components/accordion/types'

export type IndicatorTurn = 'down' | 'right' | 'plus'

export const isIndicatorRender = (
  indicator: AccordionIndicator
): indicator is AccordionIndicatorRender => typeof indicator === 'function'

export const isIndicatorShape = (
  indicator: AccordionIndicator
): indicator is AccordionIndicatorShape =>
  indicator === 'chevron' || indicator === 'plus'

export const indicatorTurnFor = (
  indicator: AccordionIndicator,
  position: AccordionIndicatorPosition
): IndicatorTurn | null => {
  if (isIndicatorRender(indicator)) return null
  if (indicator === 'plus') return 'plus'
  return position === 'start' ? 'right' : 'down'
}
