'use client'

import React from 'react'
import Script from 'next/script'
import { GA_ID } from '~/config/analytics'
import { useConsent } from '~/contexts/consent/ConsentContext'
import { ensureGtag } from '~/utils/consent/gtag'

export const Analytics: React.FC = () => {
  const { choice } = useConsent()
  const granted = Boolean(GA_ID && choice?.analytics)
  const configured = React.useRef(false)

  React.useEffect(() => {
    if (!granted || configured.current) return
    configured.current = true
    const gtag = ensureGtag()
    gtag('consent', 'update', { analytics_storage: 'granted' })
    gtag('js', new Date())
    gtag('config', GA_ID)
  }, [granted])

  if (!granted) return null

  return (
    <Script
      id="ga"
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      strategy="afterInteractive"
    />
  )
}
