import React, { useEffect, useMemo, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { useStorybookApi, useStorybookState } from 'storybook/manager-api'
import { FiX } from 'react-icons/fi'
import {
  noticesForSlot,
  parseInline,
  readDismissedNotices,
  resolveNotices,
  writeDismissedNotices,
  type LinkTarget,
  type NoticeInput,
} from '@clera/docs/notices'
import { renderNoticeIcon } from '@clera/docs/notice-icons'
import { SITE_NOTICES } from '../siteNotices'

const EMPTY: NoticeInput[] = []
const BODY_CLASS = 'clera-has-announcement'

const hrefOf = (target: LinkTarget) => {
  if (target.kind === 'story') return `?path=/docs/${target.id}`
  if (target.kind === 'anchor') return `#${target.id}`
  return target.href
}

const AnnouncementLink = ({
  target,
  className,
  children,
}: {
  target: LinkTarget
  className?: string
  children: ReactNode
}) => {
  const api = useStorybookApi()
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (target.kind !== 'story') return
    event.preventDefault()
    api.selectStory(target.id)
  }
  const external =
    target.kind === 'external'
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {}
  return (
    <a className={className} href={hrefOf(target)} onClick={onClick} {...external}>
      {children}
    </a>
  )
}

const renderText = (value: ReactNode) => {
  if (typeof value !== 'string') return value
  return parseInline(value).map((token, index) => {
    if (token.kind === 'text') return <React.Fragment key={index}>{token.value}</React.Fragment>
    if (token.kind === 'code') return <code key={index}>{token.value}</code>
    return (
      <AnnouncementLink key={index} target={token.target} className="clera-announcement-link">
        {token.label}
      </AnnouncementLink>
    )
  })
}

export const AnnouncementBar = () => {
  const api = useStorybookApi()
  useStorybookState()
  const notices = api.getCurrentParameter<NoticeInput[]>('notices') ?? EMPTY
  const [dismissed, setDismissed] = useState(readDismissedNotices)

  const notice = useMemo(
    () =>
      noticesForSlot(
        resolveNotices([...notices, ...SITE_NOTICES], {
          dismissed,
        }),
        'header'
      )[0],
    [notices, dismissed]
  )

  useEffect(() => {
    document.body.classList.toggle(BODY_CLASS, Boolean(notice))
    return () => document.body.classList.remove(BODY_CLASS)
  }, [notice])

  if (!notice) return null

  const dismiss = () => {
    const next = new Set(dismissed).add(notice.id)
    writeDismissedNotices(next)
    setDismissed(next)
  }

  return (
    <div
      className="clera-announcement"
      role="region"
      aria-label="Announcement"
      data-tone={notice.tone}
      data-variant={notice.variant}
    >
      <div className="clera-announcement-content">
        {renderNoticeIcon(notice.icon, 'clera-announcement-icon')}
        <p className="clera-announcement-text">
          {notice.title ? (
            <strong className="clera-announcement-title">{renderText(notice.title)}</strong>
          ) : null}
          {notice.message ? <span>{renderText(notice.message)}</span> : null}
          {notice.link ? (
            <AnnouncementLink target={notice.link.target} className="clera-announcement-link">
              {notice.link.label}
            </AnnouncementLink>
          ) : null}
        </p>
        {notice.actions.map(action => (
          <AnnouncementLink
            key={action.label}
            target={action.target}
            className={`clera-announcement-action is-${action.variant}`}
          >
            {action.label}
          </AnnouncementLink>
        ))}
      </div>
      {notice.closable ? (
        <button
          type="button"
          className="clera-announcement-close"
          aria-label="Dismiss announcement"
          onClick={dismiss}
        >
          <FiX aria-hidden />
        </button>
      ) : null}
    </div>
  )
}
