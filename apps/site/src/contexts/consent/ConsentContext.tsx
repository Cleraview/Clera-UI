'use client'

import React from 'react'
import {
  clearAnalyticsCookies,
  readConsent,
  writeConsent,
  type ConsentChoice,
} from '~/utils/consent/storage'
import { updateAnalyticsConsent } from '~/utils/consent/gtag'

type ConsentContextValue = {
  ready: boolean
  choice: ConsentChoice | null
  preferencesOpen: boolean
  setPreferencesOpen: (open: boolean) => void
  save: (analytics: boolean) => void
}

const ConsentContext = React.createContext<ConsentContextValue | null>(null)

export const useConsent = () => {
  const value = React.useContext(ConsentContext)
  if (!value) throw new Error('useConsent must be used inside ConsentProvider')
  return value
}

export const ConsentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [ready, setReady] = React.useState(false)
  const [choice, setChoice] = React.useState<ConsentChoice | null>(null)
  const [preferencesOpen, setPreferencesOpen] = React.useState(false)

  React.useEffect(() => {
    setChoice(readConsent())
    setReady(true)
  }, [])

  const save = React.useCallback((analytics: boolean) => {
    setChoice(writeConsent(analytics))
    updateAnalyticsConsent(analytics)
    if (!analytics) clearAnalyticsCookies()
    setPreferencesOpen(false)
  }, [])

  const value = React.useMemo(
    () => ({ ready, choice, preferencesOpen, setPreferencesOpen, save }),
    [ready, choice, preferencesOpen, save]
  )

  return (
    <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
  )
}
