'use client'

import React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { FiX } from 'react-icons/fi'
import { cn } from '@/utils/tailwind'
import { isToastTarget } from './_utils'
import * as styles from './styles'

export type DialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: React.ReactNode
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  position?: 'center' | 'top' | 'bottom'
  showCloseButton?: boolean
  loading?: boolean
  blur?: boolean
  onOpenAutoFocus?: (event: Event) => void
  headerClassName?: string
  headerStyle?: React.CSSProperties
  hideTitle?: boolean
  className?: string
  overlayClassName?: string
  onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>
}

type DialogSubcomponents = {
  Head: React.FC<{ children: React.ReactNode }>
  Content: React.FC<{ children: React.ReactNode; className?: string }>
  Footer: React.FC<{ children: React.ReactNode; className?: string }>
}

const Dialog: React.FC<DialogProps> & DialogSubcomponents = ({
  open,
  onOpenChange,
  title,
  description,
  children,
  size = 'lg',
  position = 'center',
  showCloseButton = true,
  loading = false,
  blur = true,
  onOpenAutoFocus,
  headerClassName,
  headerStyle,
  hideTitle = false,
  className,
  overlayClassName,
  onKeyDown,
}) => {
  const showHeader = (Boolean(title) && !hideTitle) || showCloseButton
  const handleOpenChange = (nextOpen: boolean) => {
    if (loading && !nextOpen) return
    onOpenChange(nextOpen)
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          data-testid="dialog-overlay"
          onPointerDown={e => {
            if (loading) e.preventDefault()
          }}
          className={cn(
            styles.overlay({ state: open ? 'open' : 'closed', blur }),
            overlayClassName
          )}
        />

        <DialogPrimitive.Content
          onOpenAutoFocus={onOpenAutoFocus}
          onKeyDown={onKeyDown}
          {...(description ? {} : { 'aria-describedby': undefined })}
          onInteractOutside={event => {
            if (loading || isToastTarget(event.target)) event.preventDefault()
          }}
          onEscapeKeyDown={e => {
            if (loading) e.preventDefault()
          }}
          className={cn(
            styles.content({
              size,
              position,
              state: open ? 'open' : 'closed',
            }),
            className
          )}
        >
          {title && hideTitle && (
            <DialogPrimitive.Title className="sr-only">
              {title}
            </DialogPrimitive.Title>
          )}
          {showHeader && (
            <div
              className={cn(styles.header, headerClassName)}
              style={headerStyle}
            >
              <div className={styles.headerText}>
                {title && !hideTitle && (
                  <DialogPrimitive.Title className={styles.title}>
                    {title}
                  </DialogPrimitive.Title>
                )}
                {description && (
                  <DialogPrimitive.Description className={styles.description}>
                    {description}
                  </DialogPrimitive.Description>
                )}
              </div>
              {showCloseButton && (
                <DialogPrimitive.Close asChild>
                  <button
                    disabled={loading}
                    aria-label="Close dialog"
                    className={styles.closeButton(loading)}
                  >
                    {FiX && <FiX className={styles.closeIcon} />}
                  </button>
                </DialogPrimitive.Close>
              )}
            </div>
          )}
          {description && !showHeader && (
            <DialogPrimitive.Description
              className={cn(styles.description, styles.standaloneDescription)}
            >
              {description}
            </DialogPrimitive.Description>
          )}
          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

const DialogHead: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className={styles.head}>{children}</div>
)

const DialogContent: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className }) => (
  <div className={cn(styles.contentWrapper, className)}>{children}</div>
)

const DialogFooter: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className }) => (
  <div className={cn(styles.footer, className)}>{children}</div>
)

Dialog.Head = DialogHead
Dialog.Content = DialogContent
Dialog.Footer = DialogFooter

export default Dialog
