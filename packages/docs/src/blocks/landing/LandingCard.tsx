'use client'

import React, { Fragment, useRef } from 'react'
import { Badge } from '@ui/components/badge'
import { cn } from '@ui/utils/tailwind'
import { DOC_STATUSES } from '@/utils/status'
import { usePreviewPlayback } from './_hooks/usePreviewPlayback'
import type { LandingPage } from './_utils/landingEntries'
import { renderPreview } from './previews'

export interface LandingCardProps {
  page: LandingPage
  code?: boolean
}

const CARD =
  'sb-unstyled group flex h-full flex-col overflow-hidden rounded-2xl border border-ds-default bg-ds-elevation-surface no-underline!'

export const LandingCard: React.FC<LandingCardProps> = ({ page, code }) => {
  const ref = useRef<HTMLElement>(null)
  const { inView, cycle, start, stop } = usePreviewPlayback(ref)
  const status = page.status ? DOC_STATUSES[page.status] : undefined
  const linked = Boolean(page.href) && !page.planned

  const body = (
    <>
      <span
        aria-hidden
        data-preview=""
        data-inview={inView ? '' : undefined}
        className="relative block h-40 shrink-0 overflow-hidden bg-ds-elevation-surface-sunken"
      >
        <Fragment key={cycle}>{renderPreview(page.name)}</Fragment>
      </span>
      <span className="flex flex-1 flex-col gap-space-xs p-space-md">
        <span className="flex flex-wrap items-center gap-space-xs">
          <span
            className={cn(
              'text-label-lg font-semibold text-ds-default',
              linked && 'underline-offset-4 group-hover:underline',
              code && 'font-(family-name:--font-code)'
            )}
          >
            {page.name}
          </span>
          {page.planned ? (
            <Badge size="xs" variant="info">
              Coming soon
            </Badge>
          ) : (
            status && (
              <Badge size="xs" variant={status.tone}>
                {status.label}
              </Badge>
            )
          )}
        </span>
        {page.description && (
          <span className="line-clamp-2 text-body-md text-ds-subtle">
            {page.description}
          </span>
        )}
      </span>
    </>
  )

  if (!linked)
    return (
      <div ref={ref as React.RefObject<HTMLDivElement>} className={CARD}>
        {body}
      </div>
    )

  return (
    <a
      ref={ref as React.RefObject<HTMLAnchorElement>}
      href={page.href}
      target="_top"
      onPointerEnter={start}
      onPointerLeave={stop}
      onFocus={start}
      onBlur={stop}
      className={cn(
        CARD,
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)'
      )}
    >
      {body}
    </a>
  )
}
