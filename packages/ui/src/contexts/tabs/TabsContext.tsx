'use client'

import { createContext, useContext } from 'react'
import type { TabsSize, TabsVariant } from '@/components/tabs/types'

export interface TabsLook {
  variant: TabsVariant
  size: TabsSize
  fullWidth: boolean
}

export interface TabsRootContextValue extends TabsLook {
  value: string
}

export interface TabsListContextValue extends TabsLook {
  mode: 'panels' | 'select'
  selected: string
}

export const TabsRootContext = createContext<TabsRootContextValue | null>(null)

export const TabsListContext = createContext<TabsListContextValue | null>(null)

export const useTabsRoot = () => useContext(TabsRootContext)

export const useTabsList = (component: string) => {
  const list = useContext(TabsListContext)
  if (!list) throw new Error(`${component} must be used inside Tabs.List`)
  return list
}
