import Link from 'next/link'
import React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Banner } from '@clera/ui'
import { SITE_NOTICES } from '@clera/docs/config/siteNotices'
import {
  noticesForSlot,
  parseInline,
  resolveNotices,
  type LinkTarget,
} from '@clera/docs/utils/notices/notices'
import { renderNoticeIcon } from '@clera/docs/utils/notices/noticeIcons'

const linkClass =
  'inline-flex items-center gap-1 rounded-sm font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-inverse)'

const NoticeLink: React.FC<{
  target: LinkTarget
  children: React.ReactNode
}> = ({ target, children }) => {
  if (target.kind === 'story') return <span>{children}</span>
  if (target.kind === 'anchor')
    return (
      <a href={`#${target.id}`} className={linkClass}>
        {children}
      </a>
    )
  if (target.kind === 'external')
    return (
      <a
        href={target.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  return (
    <Link href={target.href} className={linkClass}>
      {children}
      <FiArrowRight aria-hidden className="size-3.5" />
    </Link>
  )
}

const renderText = (value: React.ReactNode) => {
  if (typeof value !== 'string') return value
  return parseInline(value).map((token, index) => {
    if (token.kind === 'text')
      return <React.Fragment key={index}>{token.value}</React.Fragment>
    if (token.kind === 'code') return <code key={index}>{token.value}</code>
    return (
      <NoticeLink key={index} target={token.target}>
        {token.label}
      </NoticeLink>
    )
  })
}

export const AnnouncementBar: React.FC = () => {
  const [notice] = noticesForSlot(resolveNotices(SITE_NOTICES), 'header')
  if (!notice) return null

  const description =
    notice.message || notice.link ? (
      <span className="hidden md:inline">
        {notice.message ? renderText(notice.message) : null}
        {notice.link ? (
          <>
            {' '}
            <NoticeLink target={notice.link.target}>
              {notice.link.label}
            </NoticeLink>
          </>
        ) : null}
      </span>
    ) : undefined

  return (
    <Banner
      fullWidth
      variant="secondary"
      rounded="none"
      align="center"
      layout="inline"
      role="region"
      aria-label="Announcement"
      truncate={false}
      icon={renderNoticeIcon(notice.icon, 'size-4') ?? false}
      title={notice.title ? renderText(notice.title) : undefined}
      description={description}
      className="min-h-9 px-space-md py-space-xs text-ds-body-sm"
    />
  )
}
