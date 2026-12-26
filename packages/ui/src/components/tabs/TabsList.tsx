'use client'

import { forwardRef } from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { useControllableState } from '@/hooks/utilities/use-controllable-state'
import { cn } from '@/utils/tailwind'
import {
  TabsListContext,
  useTabsRoot,
  type TabsLook,
  type TabsRootContextValue,
} from '@/contexts/tabs/TabsContext'
import { styles } from '@/components/tabs/styles'
import type {
  TabsAppearance,
  TabsListProps,
  TabsSelection,
} from '@/components/tabs/types'

type ListPartProps = Omit<
  TabsListProps,
  keyof TabsSelection | keyof TabsAppearance
> & {
  look: TabsAppearance
}

const SELECT_LOOK: TabsLook = {
  variant: 'underline',
  size: 'md',
  fullWidth: false,
}

const resolveLook = (look: TabsAppearance, fallback: TabsLook): TabsLook => ({
  variant: look.variant ?? fallback.variant,
  size: look.size ?? fallback.size,
  fullWidth: look.fullWidth ?? fallback.fullWidth,
})

const hasOwnSelection = ({
  value,
  defaultValue,
  onValueChange,
}: TabsSelection) =>
  value !== undefined ||
  defaultValue !== undefined ||
  onValueChange !== undefined

const PanelsList = forwardRef<
  HTMLDivElement,
  ListPartProps & { root: TabsRootContextValue }
>(({ root, look, className, children, ...props }, ref) => {
  const resolved = resolveLook(look, root)
  return (
    <TabsListContext.Provider
      value={{ ...resolved, mode: 'panels', selected: root.value }}
    >
      <TabsPrimitive.List
        ref={ref}
        className={cn(styles.list(resolved), className)}
        {...props}
      >
        {children}
      </TabsPrimitive.List>
    </TabsListContext.Provider>
  )
})
PanelsList.displayName = 'Tabs.PanelsList'

const SelectList = forwardRef<
  HTMLDivElement,
  ListPartProps & { selection: TabsSelection }
>(({ selection, look, className, children, ...props }, ref) => {
  const [selected, setSelected] = useControllableState({
    value: selection.value,
    defaultValue: selection.defaultValue ?? '',
    onChange: selection.onValueChange,
  })
  const resolved = resolveLook(look, SELECT_LOOK)
  return (
    <TabsListContext.Provider value={{ ...resolved, mode: 'select', selected }}>
      <RadioGroupPrimitive.Root
        ref={ref}
        value={selected}
        onValueChange={setSelected}
        orientation="horizontal"
        loop
        className={cn(styles.list(resolved), className)}
        {...props}
      >
        {children}
      </RadioGroupPrimitive.Root>
    </TabsListContext.Provider>
  )
})
SelectList.displayName = 'Tabs.SelectList'

export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(
  (
    { value, defaultValue, onValueChange, variant, size, fullWidth, ...props },
    ref
  ) => {
    const root = useTabsRoot()
    const look = { variant, size, fullWidth }
    const selection = { value, defaultValue, onValueChange }
    if (root && !hasOwnSelection(selection)) {
      return <PanelsList ref={ref} root={root} look={look} {...props} />
    }
    return <SelectList ref={ref} selection={selection} look={look} {...props} />
  }
)
TabsList.displayName = 'Tabs.List'
