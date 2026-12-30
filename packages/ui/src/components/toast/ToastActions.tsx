import { Button } from '@/components/button'
import { cn } from '@/utils/tailwind'
import type { CustomToastButton, ToastActionPlacement } from './types'
import { toastStyles } from './styles'

interface ToastActionsProps {
  actions: CustomToastButton[]
  placement?: ToastActionPlacement
  onAction: (action: CustomToastButton) => void
}

const isBeside = (placement?: ToastActionPlacement) =>
  placement === 'left' || placement === 'right'

export const ToastActions = ({
  actions,
  placement,
  onAction,
}: ToastActionsProps) => (
  <div
    className={cn(
      toastStyles.actionList,
      isBeside(placement) && toastStyles.actionListStacked
    )}
  >
    {actions.map((action, index) => (
      <Button
        key={`${action.label}-${index}`}
        size="sm"
        variant={action.variant ?? 'light'}
        onClick={() => onAction(action)}
      >
        {action.label}
      </Button>
    ))}
  </div>
)
