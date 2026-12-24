'use client'

import React from 'react'
import { cn } from '@ui/utils/tailwind'
import { useLandingPages } from './_hooks/useLandingPages'
import { heroPicks } from './_utils/heroPicks'
import { hasPreview, renderPreview } from './previews'

export interface LandingHeroProps {
  group: string
  children: React.ReactNode
  className?: string
}

const TILTS = [
  'left-0 top-12 -rotate-6',
  'right-0 top-12 rotate-6',
  'left-1/2 top-0 z-10 -translate-x-1/2',
]

export const LandingHero: React.FC<LandingHeroProps> = ({
  group,
  children,
  className,
}) => {
  const { groups } = useLandingPages(group)
  const picks = groups ? heroPicks(groups, TILTS.length, hasPreview) : []

  return (
    <div
      data-landing-hero=""
      className={cn(
        'grid items-center gap-space-xl md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]',
        className
      )}
    >
      <div className="max-w-[580px] [&_h1]:mb-space-md! [&_h1]:text-4xl! [&_h1]:leading-tight! [&_h1]:font-bold! [&_h1]:tracking-tight md:[&_h1]:text-5xl! md:[&_h1]:leading-[52px]! [&_p]:text-body-lg! [&_p]:text-ds-subtle!">
        {children}
      </div>
      <div
        aria-hidden
        data-preview=""
        data-inview=""
        className="relative hidden h-64 md:block"
      >
        {picks.map((page, i) => (
          <span
            key={page.id}
            className={cn(
              'absolute block h-40 w-60 overflow-hidden rounded-2xl border border-ds-default bg-ds-elevation-surface-sunken shadow-md',
              TILTS[i]
            )}
          >
            {renderPreview(page.name)}
          </span>
        ))}
      </div>
    </div>
  )
}
