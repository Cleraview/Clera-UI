'use client'

import { createContext, useContext } from 'react'
import type {
  BubbleAvatarAlign,
  BubblePosition,
  BubbleReactionsPlacement,
  BubbleSide,
  BubbleTimePlacement,
  BubbleVariant,
} from './Bubble'
import type { BubbleReactionVariant } from './reactionUtils'

export interface BubbleGroupContextValue {
  side?: BubbleSide
  variant?: BubbleVariant
  avatar?: React.ReactNode
  avatarAlign?: BubbleAvatarAlign
  timePlacement?: BubbleTimePlacement
  reactionsPlacement?: BubbleReactionsPlacement
  reactionsVariant?: BubbleReactionVariant
  name?: React.ReactNode
  position?: BubblePosition
  tail?: boolean
}

export const BubbleGroupContext = createContext<BubbleGroupContextValue>({})

export const useBubbleGroup = () => useContext(BubbleGroupContext)
