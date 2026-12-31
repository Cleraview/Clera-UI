'use client'

import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { DisclosureHeader } from './DisclosureHeader'
import { DisclosurePanel } from './DisclosurePanel'
import { DisclosureTriggerContent } from './DisclosureTriggerContent'
import { elementRadius } from '@/components/_core/element-config'
import { cn } from '@/utils/tailwind'
import { resolveIconAlign } from './_utils'
import type { ElementRadius } from '@/components/_core/element-config'
import type {
  AccordionIndicatorPosition,
  AccordionClassNames,
  AccordionContentStyle,
  AccordionHeadingLevel,
  AccordionIconAlign,
  AccordionIndicator,
  AccordionItem,
  AccordionSize,
  AccordionVariant,
} from './types'
import { accordionStyles, disclosureStyles } from './styles'

interface AccordionEntryProps {
  item: AccordionItem
  idPrefix: string
  isOpen: boolean
  isRegion: boolean
  isDisabled: boolean
  variant: AccordionVariant
  size: AccordionSize
  rounded: ElementRadius
  indicator: AccordionIndicator
  indicatorPosition: AccordionIndicatorPosition
  contentStyle: AccordionContentStyle
  iconAlign?: AccordionIconAlign
  headingLevel: AccordionHeadingLevel
  hoverEffect: boolean
  classNames: AccordionClassNames
}

export const AccordionEntry = ({
  item,
  idPrefix,
  isOpen,
  isRegion,
  isDisabled,
  variant,
  size,
  rounded,
  indicator,
  indicatorPosition,
  contentStyle,
  iconAlign,
  headingLevel,
  hoverEffect,
  classNames,
}: AccordionEntryProps) => {
  const HeadingTag = `h${headingLevel}` as const
  const itemIndicator = item.indicator ?? indicator
  const isBoxed = variant !== 'ghost'
  const align = resolveIconAlign(iconAlign, Boolean(item.description))
  const hasOwnSurface = variant === 'separated' || variant === 'filled'
  const leadingCount =
    Number(Boolean(item.icon)) + Number(indicatorPosition === 'start')
  const triggerId = `${idPrefix}-trigger`
  const panelId = `${idPrefix}-panel`

  return (
    <AccordionPrimitive.Item
      value={item.value}
      disabled={isDisabled}
      data-slot="item"
      className={cn(
        accordionStyles.item({ variant }),
        hasOwnSurface && elementRadius[rounded],
        classNames.item
      )}
    >
      <DisclosureHeader
        action={item.action}
        indicator={itemIndicator}
        align={align}
        isOpen={isOpen}
        isDisabled={isDisabled}
        isBoxed={isBoxed}
        hoverEffect={hoverEffect}
        size={size}
        leadingCount={leadingCount}
        indicatorPosition={indicatorPosition}
        classNames={classNames}
      >
        <AccordionPrimitive.Header asChild>
          <HeadingTag className={disclosureStyles.heading}>
            <AccordionPrimitive.Trigger
              id={triggerId}
              aria-controls={panelId}
              data-slot="trigger"
              className={cn(
                disclosureStyles.trigger({ size }),
                classNames.trigger
              )}
            >
              <DisclosureTriggerContent
                title={item.title}
                description={item.description}
                icon={item.icon}
                indicator={itemIndicator}
                align={align}
                isOpen={isOpen}
                size={size}
                indicatorPosition={indicatorPosition}
                classNames={classNames}
              />
            </AccordionPrimitive.Trigger>
          </HeadingTag>
        </AccordionPrimitive.Header>
      </DisclosureHeader>
      <DisclosurePanel
        id={panelId}
        labelledBy={triggerId}
        isOpen={isOpen}
        isRegion={isRegion}
        boxed={isBoxed}
        size={size}
        leadingCount={leadingCount}
        contentStyle={contentStyle}
        className={classNames.content}
      >
        {item.content}
      </DisclosurePanel>
    </AccordionPrimitive.Item>
  )
}
