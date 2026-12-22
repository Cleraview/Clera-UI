'use client'

import type React from 'react'
import { ThemeProvider } from '@clera/ui/theme'
import { AnnouncementBar } from '~/components/layout/AnnouncementBar'
import { SiteNav } from '~/components/layout/SiteNav'

export const SiteChrome: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <ThemeProvider>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-space-md focus:top-space-md focus:z-50 focus:rounded-md focus:bg-ds-elevation-surface focus:px-space-md focus:py-space-sm focus:outline-2 focus:outline-(--border-color-ds-focused)"
    >
      Skip to content
    </a>
    <AnnouncementBar />
    <SiteNav />
    {children}
  </ThemeProvider>
)
