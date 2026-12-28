import { RiAddLine, RiArrowDownSLine, RiArrowRightSLine } from 'react-icons/ri'
import { cn } from '@/utils/tailwind'
import {
  indicatorTurnFor,
  isIndicatorRender,
  isIndicatorShape,
  type IndicatorTurn,
} from './_utils'
import type {
  AccordionIconAlign,
  AccordionIndicator,
  AccordionIndicatorPosition,
  AccordionSize,
} from './types'
import { disclosureStyles } from './styles'

const INDICATOR_ICONS: Record<IndicatorTurn, typeof RiAddLine> = {
  down: RiArrowDownSLine,
  right: RiArrowRightSLine,
  plus: RiAddLine,
}

interface DisclosureIndicatorProps {
  indicator: AccordionIndicator
  position: AccordionIndicatorPosition
  isOpen: boolean
  size: AccordionSize
  align: AccordionIconAlign
  className?: string
}

const IndicatorContent = ({
  indicator,
  turn,
  isOpen,
}: {
  indicator: AccordionIndicator
  turn: IndicatorTurn | null
  isOpen: boolean
}) => {
  if (isIndicatorRender(indicator)) return <>{indicator({ isOpen })}</>
  if (!isIndicatorShape(indicator) || !turn) return <>{indicator}</>
  const IndicatorIcon = INDICATOR_ICONS[turn]
  return <IndicatorIcon />
}

export const DisclosureIndicator = ({
  indicator,
  position,
  isOpen,
  size,
  align,
  className,
}: DisclosureIndicatorProps) => {
  const turn = indicatorTurnFor(indicator, position)
  return (
    <span
      aria-hidden
      data-slot="indicator"
      className={cn(
        disclosureStyles.indicator(size, turn, isOpen, align),
        className
      )}
    >
      <IndicatorContent indicator={indicator} turn={turn} isOpen={isOpen} />
    </span>
  )
}
