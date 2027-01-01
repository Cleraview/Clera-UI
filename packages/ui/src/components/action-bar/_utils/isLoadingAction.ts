import type { ActionBarAction } from '@/components/action-bar/types'

export const isLoadingAction = (action: ActionBarAction) =>
  action.type !== 'separator' && Boolean(action.loading)
