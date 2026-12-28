'use client'

import { forwardRef, useCallback, useMemo, useState } from 'react'
import { shouldUseRegions } from '@/components/accordion/_utils'
import {
  CollapsibleGroupProvider,
  type CollapsibleGroupContextValue,
} from '@/contexts/collapsible-group/CollapsibleGroupContext'
import {
  omitOpenValueProps,
  useOpenValues,
} from '@/hooks/utilities/use-open-values'
import { cn } from '@/utils/tailwind'
import { addValue, removeValue } from './_utils'
import type { CollapsibleGroupProps } from './types'
import { collapsibleGroupStyles } from './styles'

export const CollapsibleGroup = forwardRef<
  HTMLDivElement,
  CollapsibleGroupProps
>((props, ref) => {
  const {
    density = 'balanced',
    dividers = false,
    className,
    children,
    ...rootProps
  } = props
  const htmlProps = omitOpenValueProps(rootProps)
  const isMultiple = props.type === 'multiple'
  const isCollapsible = isMultiple ? true : (props.collapsible ?? true)
  const { openValues, setOpenValues } = useOpenValues(props)
  const [itemValues, setItemValues] = useState<string[]>([])

  const register = useCallback((value: string) => {
    setItemValues(previous => addValue(previous, value))
    return () => setItemValues(previous => removeValue(previous, value))
  }, [])

  const setOpen = useCallback(
    (value: string, open: boolean) => {
      if (open)
        return setOpenValues(previous =>
          isMultiple ? addValue(previous, value) : [value]
        )
      if (isCollapsible) setOpenValues(previous => removeValue(previous, value))
    },
    [isCollapsible, isMultiple, setOpenValues]
  )

  const openAll = useCallback(() => {
    if (isMultiple) setOpenValues(itemValues)
  }, [isMultiple, itemValues, setOpenValues])

  const closeAll = useCallback(() => {
    if (isCollapsible) setOpenValues([])
  }, [isCollapsible, setOpenValues])

  const context = useMemo<CollapsibleGroupContextValue>(
    () => ({
      value: openValues,
      isOpen: value => openValues.includes(value),
      setOpen,
      openAll,
      closeAll,
      density,
      hasRegions: shouldUseRegions(itemValues.length),
      register,
    }),
    [
      closeAll,
      density,
      itemValues.length,
      openAll,
      openValues,
      register,
      setOpen,
    ]
  )

  return (
    <CollapsibleGroupProvider value={context}>
      <div
        {...htmlProps}
        ref={ref}
        className={cn(collapsibleGroupStyles({ dividers }), className)}
      >
        {children}
      </div>
    </CollapsibleGroupProvider>
  )
})

CollapsibleGroup.displayName = 'CollapsibleGroup'
