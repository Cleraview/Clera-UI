'use client'

import { createContext, useContext } from 'react'

export type CollapsibleGroupDensity = 'compact' | 'balanced' | 'spacious'

export interface CollapsibleGroupApi {
  value: string[]
  isOpen: (value: string) => boolean
  setOpen: (value: string, open: boolean) => void
  openAll: () => void
  closeAll: () => void
}

export interface CollapsibleGroupContextValue extends CollapsibleGroupApi {
  density: CollapsibleGroupDensity
  hasRegions: boolean
  register: (value: string) => () => void
}

const CollapsibleGroupContext =
  createContext<CollapsibleGroupContextValue | null>(null)

export const CollapsibleGroupProvider = CollapsibleGroupContext.Provider

export const useCollapsibleGroupContext = () =>
  useContext(CollapsibleGroupContext)

export const useCollapsibleGroup = (): CollapsibleGroupApi => {
  const context = useContext(CollapsibleGroupContext)
  if (!context)
    throw new Error('useCollapsibleGroup must be used inside CollapsibleGroup')
  const { value, isOpen, setOpen, openAll, closeAll } = context
  return { value, isOpen, setOpen, openAll, closeAll }
}
