import type { ReactNode } from 'react'
import { DisclosureIndicator } from './DisclosureIndicator'
import { cn } from '@/utils/tailwind'
import { contentIndent, negateLength } from './_utils'
import type { CollapsibleGroupDensity } from '@/contexts/collapsible-group/CollapsibleGroupContext'
import type {
  AccordionIndicatorPosition,
  AccordionClassNames,
  AccordionIconAlign,
  AccordionIndicator,
  AccordionSize,
} from './types'
import { disclosureStyles, headerBlock } from './styles'

interface DisclosureHeaderProps {
  children: ReactNode
  action?: ReactNode
  indicator: AccordionIndicator
  align: AccordionIconAlign
  isOpen: boolean
  isDisabled: boolean
  isBoxed: boolean
  hoverEffect: boolean
  size: AccordionSize
  leadingCount: number
  density?: CollapsibleGroupDensity
  indicatorPosition: AccordionIndicatorPosition
  classNames: AccordionClassNames
}

export const DisclosureHeader = ({
  children,
  action,
  indicator,
  align,
  isOpen,
  isDisabled,
  isBoxed,
  hoverEffect,
  size,
  leadingCount,
  density = 'balanced',
  indicatorPosition,
  classNames,
}: DisclosureHeaderProps) => {
  const indent = action ? contentIndent(size, leadingCount) : undefined
  return (
    <div
      data-slot="header"
      data-disabled={isDisabled ? '' : undefined}
      className={cn(
        disclosureStyles.header({ boxed: isBoxed, hoverEffect, size }),
        headerBlock(size, density, isBoxed),
        classNames.header
      )}
    >
      <div
        className={disclosureStyles.headerMain({ size })}
        style={{ paddingInlineStart: indent }}
      >
        <div
          className={disclosureStyles.headerLead}
          style={{ marginInlineStart: negateLength(indent) }}
        >
          {children}
        </div>
        {action && (
          <div
            data-slot="action"
            className={cn(
              disclosureStyles.action({ align }),
              classNames.action
            )}
          >
            {action}
          </div>
        )}
      </div>
      {indicatorPosition === 'end' && (
        <DisclosureIndicator
          indicator={indicator}
          position="end"
          align={align}
          isOpen={isOpen}
          size={size}
          className={classNames.indicator}
        />
      )}
    </div>
  )
}
