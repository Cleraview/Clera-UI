'use client'

import { createContext, useContext } from 'react'
import type { AvatarShape, AvatarSize } from './Avatar'

export interface AvatarGroupContextValue {
  size?: AvatarSize
  shape?: AvatarShape
  grouped: boolean
}

export const AvatarGroupContext = createContext<AvatarGroupContextValue>({
  grouped: false,
})

export const useAvatarGroup = () => useContext(AvatarGroupContext)
