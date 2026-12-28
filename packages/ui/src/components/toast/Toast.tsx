'use client'

import React, { useState } from 'react'
import { AiOutlineClose } from 'react-icons/ai'
import { Button } from '@/components/button'
import { cn } from '@/utils/tailwind'
import { closeOptionsOf } from './_utils/closeOptions'
import type { ToastButton, ToastClassNames, ToastProps } from './types'
import { toastStyles } from './styles'

const CLOSE_DELAY_MS = 150

interface ToastActionContentProps {
  action?: React.ReactNode
  button?: ToastButton
}

const ToastActionContent = ({ action, button }: ToastActionContentProps) => {
  if (!button) return <>{action}</>
  return (
    <div className={toastStyles.actionRow}>
      {action}
      <Button size="sm" variant="light" onClick={button.onClick}>
        {button.label}
      </Button>
    </div>
  )
}

interface SideActionProps {
  placement: 'left' | 'right'
  classNames: ToastClassNames
  children: React.ReactNode
}

const SideAction = ({ placement, classNames, children }: SideActionProps) => (
  <div
    className={cn(
      toastStyles.sideAction,
      placement === 'left'
        ? toastStyles.sideActionLeft
        : toastStyles.sideActionRight,
      classNames.action
    )}
  >
    {children}
  </div>
)

export const Toast: React.FC<ToastProps> = ({
  title,
  description,
  icon,
  action,
  button,
  actionPlacement = 'bottom',
  variant = 'primary',
  rounded,
  closable = false,
  onClose,
  afterClose,
  className,
  classNames = {},
}) => {
  const [visible, setVisible] = useState(true)
  const close = closeOptionsOf(closable)

  const handleClose = (event: React.MouseEvent<HTMLButtonElement>) => {
    setVisible(false)
    onClose?.(event)
    setTimeout(() => afterClose?.(), CLOSE_DELAY_MS)
  }

  if (!visible) return null

  const hasAction = Boolean(action || button)
  const isBottom = actionPlacement === 'bottom' || !hasAction
  const actionContent = hasAction && (
    <ToastActionContent action={action} button={button} />
  )

  return (
    <div
      role="status"
      className={cn(
        toastStyles.root({ variant, rounded }),
        isBottom && title && description ? 'items-start' : 'items-center',
        className
      )}
    >
      {icon && (
        <div className={cn(toastStyles.icon, classNames.icon)}>{icon}</div>
      )}

      {actionContent && actionPlacement === 'left' && (
        <SideAction placement="left" classNames={classNames}>
          {actionContent}
        </SideAction>
      )}

      <div className={cn(toastStyles.content, classNames.content)}>
        {title && (
          <div
            className={cn(
              toastStyles.title,
              description && 'font-semibold',
              classNames.title
            )}
          >
            {title}
          </div>
        )}
        {description && (
          <div className={cn(toastStyles.description, classNames.description)}>
            {description}
          </div>
        )}
        {actionContent && isBottom && (
          <div className={cn(toastStyles.action, classNames.action)}>
            {actionContent}
          </div>
        )}
      </div>

      {actionContent && actionPlacement === 'right' && (
        <SideAction placement="right" classNames={classNames}>
          {actionContent}
        </SideAction>
      )}

      {close && (
        <button
          type="button"
          aria-label={close.label}
          onClick={handleClose}
          className={cn(toastStyles.closeButton, classNames.close)}
        >
          {close.icon ?? <AiOutlineClose aria-hidden />}
        </button>
      )}
    </div>
  )
}

Toast.displayName = 'Toast'

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const sonner = require('./customToast') as unknown as {
    customToast?: (title: React.ReactNode, opts?: unknown) => unknown
    toast?: (title: React.ReactNode, opts?: unknown) => unknown
  }
  if (sonner && typeof sonner.customToast === 'function') {
    ;(Toast as unknown as { show?: typeof sonner.customToast }).show =
      sonner.customToast
  }
} catch {}
