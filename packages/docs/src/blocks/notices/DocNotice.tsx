import React from 'react'
import { Alert } from '@ui/components/alert'
import { Button } from '@ui/components/button'
import type { ElementVariant } from '@ui/components/_core/element-config'
import { cn } from '@ui/utils/tailwind'
import {
  parseInline,
  type NoticeVariant,
  type NoticeTone,
  type ResolvedAction,
  type ResolvedNotice,
} from '@/utils/notices/notices'
import { renderNoticeIcon } from '@/utils/notices/noticeIcons'
import { NoticeLink } from './NoticeLink'

const SOLID: Record<NoticeTone, ElementVariant> = {
  primary: 'primary',
  info: 'info',
  success: 'success',
  warning: 'warning',
  light: 'light',
  destructive: 'destructive',
}

const OUTLINE: Record<NoticeTone, ElementVariant> = {
  primary: 'outlinePrimary',
  info: 'outlineInfo',
  success: 'outlineSuccess',
  warning: 'outlineWarning',
  light: 'outlineLight',
  destructive: 'outlineDestructive',
}

const toneVariant = (tone: NoticeTone, variant: NoticeVariant) =>
  variant === 'solid' ? SOLID[tone] : OUTLINE[tone]

const ACTION_VARIANTS: Record<
  'solid' | 'outline',
  Record<ResolvedAction['variant'], ElementVariant>
> = {
  solid: { primary: 'light', secondary: 'outlineLight', link: 'ghost' },
  outline: { primary: 'primary', secondary: 'outlineSecondary', link: 'ghost' },
}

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
  const variants =
    ACTION_VARIANTS[
      notice.variant === 'solid' && notice.tone !== 'light'
        ? 'solid'
        : 'outline'
    ]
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
  onDismiss?: (id: string) => void
  className?: string
}

export const DocNotice: React.FC<DocNoticeProps> = ({
  notice,
  onDismiss,
  className,
}) => {
  if (notice.render)
    return (
      <div data-notice={notice.id} className={className}>
        {notice.render()}
      </div>
    )

  return (
    <div
      data-notice={notice.id}
      className={cn(
        'sb-unstyled not-prose [&_code]:rounded-sm [&_code]:bg-current/10 [&_code]:px-1 [&_code]:font-mono [&_code]:text-[0.9em]',
        className
      )}
    >
      <Alert
        variant={toneVariant(notice.tone, notice.variant)}
        banner={notice.layout === 'banner'}
        icon={renderNoticeIcon(notice.icon)}
        title={renderText(notice.title)}
        description={renderMessage(notice)}
        truncate={notice.layout === 'compact'}
        action={renderActions(notice)}
        actionPlacement={notice.actionPlacement}
        closable={notice.closable}
        onClose={() => onDismiss?.(notice.id)}
      />
    </div>
  )
}
