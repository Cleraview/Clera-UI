'use client'

import type React from 'react'
import { usePathname } from 'next/navigation'
import { ThemeProvider } from '@clera/ui/theme'
import {
  Analytics,
  CookieBanner,
  CookiePreferences,
} from '~/components/consent'
import { ConsentProvider } from '~/contexts/consent/ConsentContext'
import { SiteChromeProvider } from '~/contexts/site-chrome/SiteChromeContext'
import { SiteFrame } from '~/components/layout/SiteFrame'
import { isPreviewRoute } from '~/utils/preview/previewRoute'

export const SiteChrome: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const pathname = usePathname()
  if (isPreviewRoute(pathname)) return <ThemeProvider>{children}</ThemeProvider>
  return (
    <ThemeProvider>
      <ConsentProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-space-md focus:top-space-md focus:z-50 focus:rounded-md focus:bg-ds-elevation-surface focus:px-space-md focus:py-space-sm focus:outline-2 focus:outline-(--border-color-ds-focused)"
        >
          Skip to content
        </a>
        <SiteChromeProvider>
          <SiteFrame>{children}</SiteFrame>
        </SiteChromeProvider>
        <CookieBanner />
        <CookiePreferences />
        <Analytics />
      </ConsentProvider>
    </ThemeProvider>
  )
}
