'use client'

import Link from 'next/link'
import type React from 'react'
import { ThemeToggle } from './ThemeToggle'

export const SiteHeader: React.FC = () => (
  <header className="sticky top-0 z-40 flex h-(--site-header-height) items-center justify-between border-b border-ds-default bg-ds-elevation-surface px-space-xl">
    <Link
      href="/"
      className="flex items-center gap-space-sm text-heading-md text-ds-default"
    >
      Clera UI
    </Link>
    <ThemeToggle />
  </header>
)
