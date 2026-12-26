'use client'

import React, { useState } from 'react'
import { type VariantProps } from 'class-variance-authority'
import { AiOutlineClose } from 'react-icons/ai'
import { type ElementVariant } from '@/components/_core/element-config'
import { cn } from '@/utils/tailwind/tailwind'
import { alertStyles } from './styles'

export type AlertAlign = 'auto' | 'start' | 'center' | 'end'
export type AlertActionPlacement = 'side' | 'bottom'
export type AlertActionDirection = 'horizontal' | 'vertical'
export type AlertContentAlign = 'start' | 'center'
export type AlertLayout = 'stacked' | 'inline'
export type AlertRole = 'alert' | 'status' | 'region' | 'note'

export interface AlertProps extends VariantProps<typeof alertStyles.root> {
  title?: React.ReactNode | string
  description?: React.ReactNode | string
  icon?: React.ReactNode
  leading?: React.ReactNode
  leadingAlign?: AlertAlign
  action?: React.ReactNode
  actionAlign?: AlertAlign
  actionPlacement?: AlertActionPlacement
  actionDirection?: AlertActionDirection
  truncate?: boolean
  variant?: ElementVariant
  banner?: boolean
  align?: AlertContentAlign
  layout?: AlertLayout
  role?: AlertRole
  'aria-label'?: string
  closable?: boolean
  onClose?: (e: React.MouseEvent<HTMLButtonElement>) => void
  afterClose?: () => void
  className?: string
}

const isFilled = (node: React.ReactNode) =>
  node !== null && node !== undefined && node !== false && node !== ''

export const Alert: React.FC<AlertProps> = ({
  title,
  description,
  icon,
  leading,
  leadingAlign = 'auto',
  action,
  actionAlign = 'auto',
  actionPlacement = 'side',
  actionDirection = 'horizontal',
  truncate = true,
  variant = 'primary',
  rounded,
  banner = false,
  align = 'start',
  layout = 'stacked',
  role = 'alert',
  'aria-label': ariaLabel,
  closable = false,
  onClose,
  afterClose,
  className,
}) => {
  const [visible, setVisible] = useState(true)

  const handleClose = (e: React.MouseEvent<HTMLButtonElement>) => {
    setVisible(false)
    onClose?.(e)
    setTimeout(() => {
      afterClose?.()
    }, 300)
  }

  if (!visible) return null

  const hasTitle = isFilled(title)
  const hasDescription = isFilled(description)
  const hasAction = isFilled(action)
  const actionBelow = hasAction && actionPlacement === 'bottom'
  const multiRow =
    (hasTitle && hasDescription && layout === 'stacked') ||
    actionBelow ||
    (hasAction && actionDirection === 'vertical')
  const resolve = (align: AlertAlign) =>
    align === 'auto' ? (multiRow ? 'start' : 'center') : align

  const resolvedLeading = resolve(leadingAlign)
  const resolvedAction = resolve(actionAlign)

  return (
    <div
      role={role}
      aria-label={ariaLabel}
      className={cn(
        alertStyles.root({ variant, rounded, banner, align }),
        className
      )}
    >
      {isFilled(leading) ? (
        <div
          data-slot="leading"
          className={alertStyles.leading({ align: resolvedLeading })}
        >
          {leading}
        </div>
      ) : (
        isFilled(icon) && (
          <div
            data-slot="icon"
            aria-hidden="true"
            className={alertStyles.icon({ align: resolvedLeading })}
          >
            {icon}
          </div>
        )
      )}

      <div
        data-slot="content"
        className={alertStyles.content({ layout, align })}
      >
        {hasTitle && (
          <div
            data-slot="title"
            className={alertStyles.title({ truncate })}
            title={truncate && typeof title === 'string' ? title : undefined}
          >
            {title}
          </div>
        )}
        {hasDescription && (
          <div
            data-slot="description"
            className={alertStyles.description({ variant })}
          >
            {description}
          </div>
        )}
        {actionBelow && (
          <div
            data-slot="action"
            className={alertStyles.actionBottom({ direction: actionDirection })}
          >
            {action}
          </div>
        )}
      </div>

      {hasAction && !actionBelow && (
        <div
          data-slot="action"
          className={alertStyles.action({
            align: resolvedAction,
            direction: actionDirection,
          })}
        >
          {action}
        </div>
      )}

      {closable && (
        <button
          type="button"
          aria-label="Close"
          data-slot="close"
          className={alertStyles.close({ align: resolvedAction })}
          onClick={handleClose}
        >
          <AiOutlineClose />
        </button>
      )}
    </div>
  )
}
