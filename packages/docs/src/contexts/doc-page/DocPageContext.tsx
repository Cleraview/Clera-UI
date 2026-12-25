import React, { createContext, useContext, useMemo } from 'react'
import { readRelated, type RelatedInput } from '@/utils/stories/related'

export interface DocPageValue {
  title?: string
  related: RelatedInput[]
}

const DocPageContext = createContext<DocPageValue>({ related: [] })

export interface DocPageProviderProps {
  title?: string
  related?: unknown
  children: React.ReactNode
}

export const DocPageProvider: React.FC<DocPageProviderProps> = ({
  title,
  related,
  children,
}) => {
  const value = useMemo(
    () => ({ title, related: readRelated(related) }),
    [title, related]
  )
  return (
    <DocPageContext.Provider value={value}>{children}</DocPageContext.Provider>
  )
}

export const useDocPage = () => useContext(DocPageContext)
