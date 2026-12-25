'use client'

import { createContext, useContext, useEffect, useMemo } from 'react'
import type React from 'react'
import { getActiveChannel, setActiveChannel } from '~/utils/storybook/channel'
import { createDocsPage } from '~/utils/storybook/createDocsPage'
import type { DocsPageValue, StoriesModule } from '~/utils/storybook/types'

const DocsPageContext = createContext<DocsPageValue | null>(null)

export const useDocsPage = () => {
  const value = useContext(DocsPageContext)
  if (!value) throw new Error('Docs blocks must render inside a docs page')
  return value
}

export const DocsPageProvider: React.FC<{
  modules: StoriesModule[]
  children: React.ReactNode
}> = ({ modules, children }) => {
  const value = useMemo(() => createDocsPage(modules), [modules])
  useEffect(() => {
    setActiveChannel(value.channel)
    return () => {
      if (getActiveChannel() === value.channel) setActiveChannel(undefined)
    }
  }, [value])
  return (
    <DocsPageContext.Provider value={value}>
      {children}
    </DocsPageContext.Provider>
  )
}
