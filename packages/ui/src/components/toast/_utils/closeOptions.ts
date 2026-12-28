import type { ToastCloseOptions, ToastProps } from '@/components/toast/types'

export const DEFAULT_CLOSE_LABEL = 'Close'

export const closeOptionsOf = (
  closable: ToastProps['closable']
):
  | (Required<Pick<ToastCloseOptions, 'label'>> &
      Pick<ToastCloseOptions, 'icon'>)
  | null => {
  if (!closable) return null
  if (closable === true) return { label: DEFAULT_CLOSE_LABEL }
  return { label: closable.label ?? DEFAULT_CLOSE_LABEL, icon: closable.icon }
}
