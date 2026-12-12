'use client'

import { forwardRef } from 'react'
import { cn } from '@/utils/tailwind/tailwind'
import { partStyles as styles } from './styles'

export interface BubbleLinkPreviewProps extends Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  'title'
> {
  href: string
  title: React.ReactNode
  description?: React.ReactNode
  siteName?: React.ReactNode
  icon?: React.ReactNode
  image?: string
}

export const BubbleLinkPreview = forwardRef<
  HTMLAnchorElement,
  BubbleLinkPreviewProps
>(
  (
    {
      href,
      title,
      description,
      siteName,
      icon,
      image,
      target = '_blank',
      rel = 'noopener noreferrer',
      className,
      ...props
    },
    ref
  ) => {
    return (
      <a
        ref={ref}
        href={href}
        target={target}
        rel={rel}
        className={cn(styles.link, className)}
        {...props}
      >
        {image && <img src={image} alt="" className={styles.linkImage} />}
        <span className={styles.linkText}>
          {(siteName || icon) && (
            <span className={cn(styles.linkSiteRow, styles.accent)}>
              {icon && <span aria-hidden="true">{icon}</span>}
              {siteName && <span className={styles.linkSite}>{siteName}</span>}
            </span>
          )}
          <span className={styles.linkTitle}>{title}</span>
          {description && (
            <span className={cn(styles.linkDescription, styles.secondary)}>
              {description}
            </span>
          )}
        </span>
      </a>
    )
  }
)

BubbleLinkPreview.displayName = 'BubbleLinkPreview'
