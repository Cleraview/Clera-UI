'use client'

import { createContext, useContext } from 'react'
import type React from 'react'

export type PlaygroundPreviewUrl = (storyId: string) => string

const PlaygroundPreviewContext = createContext<PlaygroundPreviewUrl | null>(
  null
)

export const PlaygroundPreviewProvider: React.FC<{
  previewUrl: PlaygroundPreviewUrl
  children: React.ReactNode
}> = ({ previewUrl, children }) => (
  <PlaygroundPreviewContext.Provider value={previewUrl}>
    {children}
  </PlaygroundPreviewContext.Provider>
)

export const usePlaygroundPreviewUrl = () =>
  useContext(PlaygroundPreviewContext)
