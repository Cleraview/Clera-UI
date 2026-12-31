'use client'

import { forwardRef } from 'react'
import { DisclosureHeader } from '@/components/accordion/DisclosureHeader'
import { DisclosurePanel } from '@/components/accordion/DisclosurePanel'
import { DisclosureTriggerContent } from '@/components/accordion/DisclosureTriggerContent'
import { elementRadius } from '@/components/_core/element-config'
import { resolveIconAlign } from '@/components/accordion/_utils'
import { useCollapsibleGroupContext } from '@/contexts/collapsible-group/CollapsibleGroupContext'
import { useCollapsible } from '@/hooks/utilities/use-collapsible'
import { cn } from '@/utils/tailwind'
import type { CollapsibleProps } from './types'
import { disclosureStyles } from '@/components/accordion/styles'
import { collapsibleStyles } from './styles'

export const Collapsible = forwardRef<HTMLDivElement, CollapsibleProps>(
  (
    {
      title,
      description,
      icon,
      action,
      children,
      open,
      defaultOpen = false,
      onOpenChange,
      disabled = false,
      variant = 'ghost',
      size = 'md',
      rounded = 'md',
      indicator = 'chevron',
      indicatorPosition = 'end',
      contentStyle = 'plain',
      iconAlign,
      headingLevel = 3,
      hoverEffect = true,
      classNames = {},
      value,
      className,
      ...rootProps
    },
    ref
  ) => {
    const { isOpen, state, triggerId, regionId, triggerProps } = useCollapsible(
      { open, defaultOpen, onOpenChange, disabled, value }
    )
    const group = useCollapsibleGroupContext()
    const isGrouped = group !== null && value !== undefined
    const density = isGrouped ? group.density : 'balanced'
    const isRegion = isGrouped ? group.hasRegions : true
    const isBoxed = variant !== 'ghost'
    const align = resolveIconAlign(iconAlign, Boolean(description))
    const leadingCount =
      Number(Boolean(icon)) + Number(indicatorPosition === 'start')
    const HeadingTag = `h${headingLevel}` as const

    return (
      <div
        {...rootProps}
        ref={ref}
        data-state={state}
        className={cn(
          collapsibleStyles.root({ variant }),
          isBoxed && elementRadius[rounded],
          className
        )}
      >
        <DisclosureHeader
          action={action}
          indicator={indicator}
          align={align}
          isOpen={isOpen}
          isDisabled={disabled}
          isBoxed={isBoxed}
          hoverEffect={hoverEffect}
          size={size}
          leadingCount={leadingCount}
          density={density}
          indicatorPosition={indicatorPosition}
          classNames={classNames}
        >
          <HeadingTag className={disclosureStyles.heading}>
            <button
              type="button"
              {...triggerProps}
              data-slot="trigger"
              data-state={state}
              className={cn(
                disclosureStyles.trigger({ size }),
                classNames.trigger
              )}
            >
              <DisclosureTriggerContent
                title={title}
                description={description}
                icon={icon}
                indicator={indicator}
                align={align}
                isOpen={isOpen}
                size={size}
                indicatorPosition={indicatorPosition}
                classNames={classNames}
              />
            </button>
          </HeadingTag>
        </DisclosureHeader>
        <DisclosurePanel
          id={regionId}
          labelledBy={triggerId}
          isOpen={isOpen}
          isRegion={isRegion}
          boxed={isBoxed}
          size={size}
          leadingCount={leadingCount}
          density={density}
          contentStyle={contentStyle}
          className={classNames.content}
        >
          {children}
        </DisclosurePanel>
      </div>
    )
  }
)

Collapsible.displayName = 'Collapsible'
