'use client'

import { forwardRef } from 'react'
import { cn } from '@/utils/tailwind/tailwind'
import { partStyles as styles } from './styles'

export interface BubbleQuoteProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  'onClick'
> {
  author?: React.ReactNode
  icon?: React.ReactNode
  onClick?: () => void
  children: React.ReactNode
}

export const BubbleQuote = forwardRef<HTMLElement, BubbleQuoteProps>(
  ({ author, icon, onClick, className, children, ...props }, ref) => {
    const content = (
      <>
        {(author || icon) && (
          <span className={cn(styles.quoteHead, styles.accent)}>
            {icon && (
              <span aria-hidden="true" className={styles.quoteIcon}>
                {icon}
              </span>
            )}
            {author && <span className={styles.quoteAuthor}>{author}</span>}
          </span>
        )}
        <span className={cn(styles.quoteText, styles.secondary)}>
          {children}
        </span>
      </>
    )
    const classes = cn(
      styles.quote({ interactive: Boolean(onClick) }),
      className
    )
    return onClick ? (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        className={classes}
        onClick={onClick}
        {...props}
      >
        {content}
      </button>
    ) : (
      <blockquote
        ref={ref as React.Ref<HTMLQuoteElement>}
        className={classes}
        {...props}
      >
        {content}
      </blockquote>
    )
  }
)

BubbleQuote.displayName = 'BubbleQuote'
