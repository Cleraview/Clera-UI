'use client'

import { createContext, useContext, type MouseEvent } from 'react'
import type {
  ScrollSpyProps,
  ScrollSpyVariant,
} from '@/components/scroll-spy/types'

export interface ScrollSpyContextValue {
  activeId: string | null
  variant: ScrollSpyVariant
  classNames: ScrollSpyProps['classNames']
  onLinkClick: (event: MouseEvent<HTMLElement>, id: string) => void
  refreshTargets: () => void
}

const ScrollSpyContext = createContext<ScrollSpyContextValue | null>(null)

export const ScrollSpyProvider = ScrollSpyContext.Provider

export const useScrollSpyContext = () => {
  const context = useContext(ScrollSpyContext)
  if (!context) throw new Error('ScrollSpy.Item must be used inside ScrollSpy')
  return context
}
