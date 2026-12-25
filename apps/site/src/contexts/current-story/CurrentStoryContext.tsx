'use client'

import { createContext, useContext } from 'react'
import type { StoryContext } from '~/utils/storybook/types'

const CurrentStoryContext = createContext<StoryContext | null>(null)

export const CurrentStoryProvider = CurrentStoryContext.Provider

export const useCurrentStory = () => {
  const value = useContext(CurrentStoryContext)
  if (!value) throw new Error('useArgs must be called inside a story')
  return value
}
