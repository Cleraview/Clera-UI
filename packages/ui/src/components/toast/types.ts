import type { MouseEvent, ReactNode } from 'react'
import type { VariantProps } from 'class-variance-authority'
import type { ExternalToast } from 'sonner'
import type { ElementVariant } from '@/components/_core/element-config'
import type { toastStyles } from './styles'

export type ToastActionPlacement = 'bottom' | 'left' | 'right'

export type ToastSlot =
  | 'icon'
  | 'content'
  | 'title'
  | 'description'
  | 'action'
  | 'close'

export type ToastClassNames = Partial<Record<ToastSlot, string>>

export interface ToastCloseOptions {
  label?: string
  icon?: ReactNode
}

export interface ToastButton {
  label: string
  onClick?: () => void
}

export interface ToastProps extends VariantProps<typeof toastStyles.root> {
  title?: ReactNode
  description?: ReactNode
  icon?: ReactNode
  action?: ReactNode
  actionPlacement?: ToastActionPlacement
  id?: string | number
  button?: ToastButton
  variant?: ElementVariant
  closable?: boolean | ToastCloseOptions
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void
  afterClose?: () => void
  className?: string
  classNames?: ToastClassNames
}

export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

export type SonnerWrapperOptions = {
  description?: ReactNode
  action?: { label: string; onClick?: () => void }
  duration?: number
  variant?: ElementVariant
  icon?: ReactNode
} & Partial<Pick<ExternalToast, 'id'>>

export type ToastStateContent = {
  title?: ReactNode
  description?: ReactNode
}

export type CustomToastButton = {
  label: string
  onClick?: () => void | Promise<unknown>
  variant?: ElementVariant
  loading?: ToastStateContent
  success?: ToastStateContent | ((data: unknown) => ToastStateContent)
  error?: ToastStateContent | ((error: unknown) => ToastStateContent)
}

export type CustomToastOptions = {
  description?: ReactNode
  icon?: ReactNode
  action?: CustomToastButton | CustomToastButton[]
  actionPlacement?: ToastActionPlacement
  button?: CustomToastButton | null
  variant?: ElementVariant
  duration?: number
  position?: ToastPosition
  closable?: boolean | ToastCloseOptions
  className?: string
  classNames?: ToastClassNames
} & Partial<Pick<ExternalToast, 'id' | 'toasterId'>>
