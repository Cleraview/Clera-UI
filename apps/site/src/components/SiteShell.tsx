'use client'

import type React from 'react'
import { ThemeProvider } from '@clera/ui/theme'
import { SiteHeader } from './SiteHeader'
import { Sidebar } from './Sidebar'

export const SiteShell: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <ThemeProvider>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-space-md focus:top-space-md focus:z-50 focus:rounded-md focus:bg-ds-elevation-surface focus:px-space-md focus:py-space-sm focus:outline-2 focus:outline-ds-focused"
    >
      Skip to content
    </a>
    <SiteHeader />
    <div className="mx-auto flex w-full max-w-[1440px]">
      <Sidebar />
      <main
        id="main"
        className="min-w-0 flex-1 px-space-xl pb-space-3xl lg:px-space-3xl"
      >
        {children}
      </main>
    </div>
  </ThemeProvider>
)
