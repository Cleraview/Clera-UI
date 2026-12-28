import type { ReactNode } from 'react'
import { DisclosureIndicator } from './DisclosureIndicator'
import { cn } from '@/utils/tailwind'
import type {
  AccordionIndicatorPosition,
  AccordionClassNames,
  AccordionIconAlign,
  AccordionIndicator,
  AccordionSize,
} from './types'
import { disclosureStyles } from './styles'

interface DisclosureTriggerContentProps {
  title: ReactNode
  description?: ReactNode
  icon?: ReactNode
  indicator: AccordionIndicator
  align: AccordionIconAlign
  isOpen: boolean
  size: AccordionSize
  indicatorPosition: AccordionIndicatorPosition
  classNames: AccordionClassNames
}

export const DisclosureTriggerContent = ({
  title,
  description,
  icon,
  indicator,
  align,
  isOpen,
  size,
  indicatorPosition,
  classNames,
}: DisclosureTriggerContentProps) => (
  <>
    {indicatorPosition === 'start' && (
      <DisclosureIndicator
        indicator={indicator}
        position="start"
        align={align}
        isOpen={isOpen}
        size={size}
        className={classNames.indicator}
      />
    )}
    {icon && (
      <span
        aria-hidden
        data-slot="icon"
        className={cn(disclosureStyles.icon({ size, align }), classNames.icon)}
      >
        {icon}
      </span>
    )}
    <span className={disclosureStyles.text}>
      <span
        data-slot="title"
        className={cn(disclosureStyles.title, classNames.title)}
      >
        {title}
      </span>
      {description && (
        <span
          data-slot="description"
          className={cn(disclosureStyles.description, classNames.description)}
        >
          {description}
        </span>
      )}
    </span>
  </>
)
