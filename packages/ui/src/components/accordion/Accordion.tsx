'use client'

import { forwardRef, useId } from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { AccordionEntry } from './AccordionEntry'
import { elementRadius } from '@/components/_core/element-config'
import { cn } from '@/utils/tailwind'
import {
  omitOpenValueProps,
  useOpenValues,
} from '@/hooks/utilities/use-open-values'
import { shouldUseRegions } from './_utils'
import type { AccordionProps } from './types'
import { accordionStyles } from './styles'

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
  (props, ref) => {
    const {
      items,
      variant = 'outline',
      size = 'md',
      rounded = 'md',
      indicator = 'chevron',
      indicatorPosition = 'end',
      contentStyle = 'plain',
      iconAlign,
      headingLevel = 3,
      hoverEffect = true,
      disabled = false,
      classNames = {},
      className,
      ...rootProps
    } = props
    const htmlProps = omitOpenValueProps(rootProps)
    const isCollapsible =
      props.type === 'multiple' ? true : (props.collapsible ?? true)
    const { openValues, setOpenValues, openSingle } = useOpenValues(props)
    const baseId = useId()
    const isRegion = shouldUseRegions(items.length)

    const rootClassName = cn(
      accordionStyles.root({ variant }),
      variant === 'outline' && elementRadius[rounded],
      className
    )

    const entries = items.map((item, index) => (
      <AccordionEntry
        key={item.value}
        item={item}
        idPrefix={`${baseId}-${index}`}
        isOpen={openValues.includes(item.value)}
        isRegion={isRegion}
        isDisabled={disabled || Boolean(item.disabled)}
        variant={variant}
        size={size}
        rounded={rounded}
        indicator={indicator}
        indicatorPosition={indicatorPosition}
        contentStyle={contentStyle}
        iconAlign={iconAlign}
        headingLevel={headingLevel}
        hoverEffect={hoverEffect}
        classNames={classNames}
      />
    ))

    if (props.type === 'multiple')
      return (
        <AccordionPrimitive.Root
          {...htmlProps}
          ref={ref}
          type="multiple"
          value={openValues}
          onValueChange={setOpenValues}
          className={rootClassName}
        >
          {entries}
        </AccordionPrimitive.Root>
      )

    return (
      <AccordionPrimitive.Root
        {...htmlProps}
        ref={ref}
        type="single"
        value={openValues[0] ?? ''}
        onValueChange={openSingle}
        collapsible={isCollapsible}
        className={rootClassName}
      >
        {entries}
      </AccordionPrimitive.Root>
    )
  }
)

Accordion.displayName = 'Accordion'
