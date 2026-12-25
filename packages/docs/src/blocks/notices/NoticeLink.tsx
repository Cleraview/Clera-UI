import React from 'react'
import { docsHref } from '@/utils/stories/docsLinks'
import type { LinkTarget } from '@/utils/notices/notices'
import { useNoticeNavigate } from '@/contexts/notices/NoticesContext'

const hrefOf = (target: LinkTarget) => {
  switch (target.kind) {
    case 'story':
      return docsHref(target.id)
    case 'anchor':
      return `#${target.id}`
    default:
      return target.href
  }
}

export interface NoticeLinkProps extends Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'target'
> {
  target: LinkTarget
}

export const NoticeLink = React.forwardRef<HTMLAnchorElement, NoticeLinkProps>(
  ({ target, onClick, children, ...rest }, ref) => {
    const navigate = useNoticeNavigate()

    const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event)
      if (event.defaultPrevented || target.kind !== 'story' || !navigate) return
      event.preventDefault()
      navigate(target.id)
    }

    const external =
      target.kind === 'external'
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {}

    return (
      <a
        ref={ref}
        href={hrefOf(target)}
        onClick={handleClick}
        {...external}
        {...rest}
      >
        {children}
      </a>
    )
  }
)

NoticeLink.displayName = 'NoticeLink'
