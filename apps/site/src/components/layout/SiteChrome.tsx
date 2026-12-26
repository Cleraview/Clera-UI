'use client'

import { usePathname } from 'next/navigation'
import type React from 'react'
import { ThemeProvider } from '@clera/ui/theme'
import {
  Analytics,
  ConsentProvider,
  CookieBanner,
  CookiePreferences,
} from '~/components/consent'
import { AnnouncementBar } from '~/components/layout/AnnouncementBar'
import { SiteFooter } from '~/components/layout/SiteFooter'
import { SiteNav } from '~/components/layout/SiteNav'
import { isDocsPath } from '~/content/sections'

export const SiteChrome: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const docs = isDocsPath(usePathname())
  return (
    <ThemeProvider>
      <ConsentProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-space-md focus:top-space-md focus:z-50 focus:rounded-md focus:bg-ds-elevation-surface focus:px-space-md focus:py-space-sm focus:outline-2 focus:outline-(--border-color-ds-focused)"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <SiteNav />
        <div className="flex-1">{children}</div>
        {!docs && <SiteFooter />}
        <CookieBanner />
        <CookiePreferences />
        <Analytics />
      </ConsentProvider>
    </ThemeProvider>
  )
}
