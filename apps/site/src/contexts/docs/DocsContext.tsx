'use client'

import { createContext, useContext, useMemo } from 'react'
import type React from 'react'
import { useDocsPage } from '~/contexts/docs-page/DocsPageContext'
import type { DocsPageValue } from '~/utils/storybook/types'

interface DocsContextValue {
  channel: DocsPageValue['channel'] | undefined
  getStoryContext: (story: { id: string }) => { args: Record<string, unknown> }
}

const fallback: DocsContextValue = {
  channel: undefined,
  getStoryContext: () => ({ args: {} }),
}

export const DocsContext = createContext<DocsContextValue>(fallback)

export const DocsContextBridge: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const page = useDocsPage()
  const value = useMemo<DocsContextValue>(
    () => ({
      channel: page.channel,
      getStoryContext: story => {
        const resolved = [...page.modules]
          .flatMap(module => Object.values(module))
          .map(candidate => page.resolveStory(candidate))
          .find(candidate => candidate?.id === story.id)
        return { args: resolved ? page.argsOf(resolved) : {} }
      },
    }),
    [page]
  )
  return <DocsContext.Provider value={value}>{children}</DocsContext.Provider>
}

export const useDocsContext = () => useContext(DocsContext)
