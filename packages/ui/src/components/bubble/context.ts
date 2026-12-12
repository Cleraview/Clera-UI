'use client'

import { createContext, useContext } from 'react'
import type { BubblePosition, BubbleSide, BubbleVariant } from './Bubble'

export interface BubbleGroupContextValue {
  side?: BubbleSide
  variant?: BubbleVariant
  avatar?: React.ReactNode
  name?: React.ReactNode
  position?: BubblePosition
  tail?: boolean
}

export const BubbleGroupContext = createContext<BubbleGroupContextValue>({})

export const useBubbleGroup = () => useContext(BubbleGroupContext)
