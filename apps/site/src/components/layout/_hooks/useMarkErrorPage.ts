'use client'

import { useEffect } from 'react'
import { useSiteChrome } from '~/contexts/SiteChromeContext'

export const useMarkErrorPage = () => {
  const { setErrorPage } = useSiteChrome()
  useEffect(() => {
    setErrorPage(true)
    return () => setErrorPage(false)
  }, [setErrorPage])
}
