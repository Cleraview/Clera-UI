import { toast as sonnerToast, type ExternalToast } from 'sonner'
import type {
  CustomToastButton,
  CustomToastOptions,
} from '@/components/toast/types'

export const MAX_ACTIONS = 3

export const toSonnerOptions = (
  options: CustomToastOptions
): Partial<ExternalToast> => {
  const sonnerOptions: Partial<ExternalToast> = {}
  if (options.duration !== undefined) sonnerOptions.duration = options.duration
  else if (options.action) sonnerOptions.duration = Infinity
  if (options.id !== undefined) sonnerOptions.id = options.id
  if (options.position !== undefined) sonnerOptions.position = options.position
  if (options.toasterId !== undefined)
    sonnerOptions.toasterId = options.toasterId
  return sonnerOptions
}

export const limitActions = (
  action: CustomToastOptions['action']
): CustomToastButton[] => {
  const actions = action ? (Array.isArray(action) ? action : [action]) : []
  if (actions.length > MAX_ACTIONS)
    console.warn(
      `[Toast] At most ${MAX_ACTIONS} actions are supported; extras will be ignored.`
    )
  return actions.slice(0, MAX_ACTIONS)
}

export const dismissingButton = (
  button: CustomToastButton | null | undefined,
  id: string | number
) =>
  button
    ? {
        label: button.label,
        onClick: () => {
          button.onClick?.()
          sonnerToast.dismiss(id)
        },
      }
    : undefined
