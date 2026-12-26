'use client'

import { usePathname } from 'next/navigation'
import type React from 'react'
import { createContext, useContext, useMemo, useState } from 'react'
import { isDocsPath } from '~/content/sections'

interface SiteChromeValue {
  docs: boolean
  setErrorPage: (error: boolean) => void
}

const SiteChromeContext = createContext<SiteChromeValue>({
  docs: false,
  setErrorPage: () => {},
})

export const SiteChromeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const pathname = usePathname()
  const [errorPage, setErrorPage] = useState(false)
  const docs = isDocsPath(pathname) && !errorPage
  const value = useMemo(() => ({ docs, setErrorPage }), [docs])
  return (
    <SiteChromeContext.Provider value={value}>
      {children}
    </SiteChromeContext.Provider>
  )
}

export const useSiteChrome = () => useContext(SiteChromeContext)
