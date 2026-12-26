'use client'

import { createContext, useContext } from 'react'
import type {
  ToolbarOrientation,
  ToolbarRadius,
  ToolbarSize,
} from '@/components/toolbar/types'

export interface ToolbarContextValue {
  size: ToolbarSize
  radius: ToolbarRadius
  orientation: ToolbarOrientation
  tooltipSide: 'top' | 'right' | 'bottom' | 'left'
}

export const ToolbarContext = createContext<ToolbarContextValue | null>(null)

export const useToolbar = (component: string) => {
  const toolbar = useContext(ToolbarContext)
  if (!toolbar) throw new Error(`${component} must be used inside Toolbar`)
  return toolbar
}
