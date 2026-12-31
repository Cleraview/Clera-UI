import React from 'react'
import { Banner } from '@ui/components/banner'
import { Button } from '@ui/components/button'
import { Callout } from '@ui/components/callout'
import type { ElementVariant } from '@ui/components/_core/element-config'
import { cn } from '@ui/utils/tailwind'
import {
  parseInline,
  type ResolvedAction,
  type ResolvedNotice,
} from '@/utils/notices/notices'
import { renderNoticeIcon } from '@/utils/notices/noticeIcons'
import { NoticeLink } from './NoticeLink'
import { calloutVariant } from '@/blocks/notices/_utils/calloutVariant'

const ACTION_VARIANTS: Record<
  'solid' | 'soft',
  Record<ResolvedAction['variant'], ElementVariant>
> = {
  solid: { primary: 'light', secondary: 'outlineLight', link: 'ghost' },
  soft: { primary: 'primary', secondary: 'outlineSecondary', link: 'ghost' },
}

const isBanner = (notice: ResolvedNotice) => notice.layout === 'banner'

const linkClass = 'font-semibold underline underline-offset-2'

const renderText = (value: React.ReactNode) => {
  if (typeof value !== 'string') return value
  return parseInline(value).map((token, index) => {
    if (token.kind === 'text')
      return <React.Fragment key={index}>{token.value}</React.Fragment>
    if (token.kind === 'code') return <code key={index}>{token.value}</code>
    return (
      <NoticeLink key={index} target={token.target} className={linkClass}>
        {token.label}
      </NoticeLink>
    )
  })
}

const renderMessage = (notice: ResolvedNotice) => {
  if (!notice.message && !notice.link) return undefined
  return (
    <>
      {renderText(notice.message)}
      {notice.link && (
        <>
          {notice.message ? ' ' : null}
          <NoticeLink target={notice.link.target} className={linkClass}>
            {notice.link.label}
          </NoticeLink>
        </>
      )}
    </>
  )
}

const renderActions = (notice: ResolvedNotice) => {
  if (!notice.actions.length) return undefined
  const surface = isBanner(notice) && notice.tone !== 'light' ? 'solid' : 'soft'
  const variants = ACTION_VARIANTS[surface]
  return (
    <div className="flex flex-wrap items-center gap-space-xs">
      {notice.actions.map(action => (
        <Button
          key={action.label}
          asChild
          size="sm"
          variant={variants[action.variant]}
        >
          <NoticeLink target={action.target}>{action.label}</NoticeLink>
        </Button>
      ))}
    </div>
  )
}

export interface DocNoticeProps {
  notice: ResolvedNotice
  fullWidth?: boolean
  onDismiss?: (id: string) => void
  className?: string
}

export const DocNotice: React.FC<DocNoticeProps> = ({
  notice,
  fullWidth = false,
  onDismiss,
  className,
}) => {
  if (notice.render)
    return (
      <div data-notice={notice.id} className={className}>
        {notice.render()}
      </div>
    )

  const content = {
    icon: renderNoticeIcon(notice.icon) ?? false,
    title: renderText(notice.title),
    description: renderMessage(notice),
    action: renderActions(notice),
    closable: notice.closable,
    onOpenChange: (isOpen: boolean) => {
      if (!isOpen) onDismiss?.(notice.id)
    },
  }

  return (
    <div
      data-notice={notice.id}
      className={cn(
        'sb-unstyled not-prose [&_code]:rounded-sm [&_code]:bg-current/10 [&_code]:px-1 [&_code]:font-mono [&_code]:text-[0.9em]',
        className
      )}
    >
      {isBanner(notice) ? (
        <Banner {...content} variant={notice.tone} rounded="md" />
      ) : (
        <Callout
          {...content}
          variant={calloutVariant(notice.tone, notice.variant)}
          fullWidth={fullWidth}
          truncate={notice.layout === 'compact'}
          actionPlacement={notice.actionPlacement}
        />
      )}
    </div>
  )
}
