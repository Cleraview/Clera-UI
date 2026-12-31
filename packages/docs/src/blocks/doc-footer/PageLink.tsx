import React from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { focusRing } from '@/blocks/doc-footer/styles'
import { pageName } from '@/utils/stories/pageName'
import { docsHref } from '@/utils/stories/docsLinks'
import type { StoryIndexEntry } from '@/utils/stories/storyIndex'

export interface PageLinkProps {
  direction: 'previous' | 'next'
  entry: StoryIndexEntry
}

const LABELS = { previous: 'Previous', next: 'Next' }

export const PageLink: React.FC<PageLinkProps> = ({ direction, entry }) => {
  const isNext = direction === 'next'
  const Arrow = isNext ? FiArrowRight : FiArrowLeft
  return (
    <a
      href={docsHref(entry.id, 'docs', './')}
      target="_top"
      rel={isNext ? 'next' : 'prev'}
      className={cn(
        'group flex min-w-0 flex-col gap-0.5 no-underline!',
        isNext && 'items-end text-right sm:col-start-2',
        focusRing,
        'max-sm:rounded-lg max-sm:border max-sm:border-ds-default max-sm:p-space-md max-sm:hover:bg-ds-neutral-subtle-hovered'
      )}
    >
      <span className="text-ds-label-sm text-ds-subtle">
        {LABELS[direction]}
      </span>
      <span
        className={cn(
          'flex max-w-full items-start gap-space-xs text-ds-label-lg font-semibold text-ds-default',
          isNext && 'flex-row-reverse'
        )}
      >
        <Arrow aria-hidden="true" className="mt-[0.2em] size-4 shrink-0" />
        <span className="min-w-0 break-words group-hover:underline">
          {pageName(entry.title)}
        </span>
      </span>
    </a>
  )
}
