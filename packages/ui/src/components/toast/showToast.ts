import { toast as sonnerToast, type ExternalToast } from 'sonner'
import { customToast } from './customToast'
import type { ReactNode } from 'react'
import type { SonnerWrapperOptions } from './types'

const toSonnerOptions = (
  options?: SonnerWrapperOptions
): Partial<ExternalToast> => {
  const sonnerOptions: Partial<ExternalToast> = {
    description: options?.description as ExternalToast['description'],
    duration: options?.duration,
  }
  if (options?.action)
    sonnerOptions.action = {
      label: options.action.label,
      onClick: options.action.onClick ?? (() => undefined),
    }
  if (options && 'id' in options) sonnerOptions.id = options.id
  return sonnerOptions
}

const hasCustomLook = (options?: SonnerWrapperOptions) =>
  Boolean(options?.variant || options?.icon)

export function showSonnerToast(
  title: ReactNode,
  options?: SonnerWrapperOptions
) {
  if (options && hasCustomLook(options))
    return customToast(title, {
      description: options.description,
      variant: options.variant,
      icon: options.icon,
      duration: options.duration,
      action: options.action,
      id: options.id,
    })
  return sonnerToast(
    title as Parameters<typeof sonnerToast>[0],
    toSonnerOptions(options)
  )
}

export const toast = showSonnerToast
