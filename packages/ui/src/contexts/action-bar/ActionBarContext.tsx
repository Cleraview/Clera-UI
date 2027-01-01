'use client'

import { createContext, useContext } from 'react'
import type {
  ActionBarClassNames,
  ActionBarVariant,
} from '@/components/action-bar/types'

export interface ActionBarContextValue {
  variant: ActionBarVariant
  isBusy: boolean
  classNames: ActionBarClassNames
}

const ActionBarContext = createContext<ActionBarContextValue | null>(null)

export const ActionBarProvider = ActionBarContext.Provider

export const useActionBar = (component: string) => {
  const actionBar = useContext(ActionBarContext)
  if (!actionBar) throw new Error(`${component} must be used inside ActionBar`)
  return actionBar
}
