import { toast as sonnerToast } from 'sonner'
import { Toast } from './Toast'
import { ToastActions } from './ToastActions'
import {
  dismissingButton,
  limitActions,
  runToastAction,
  toSonnerOptions,
} from './_utils'
import type { ReactNode } from 'react'
import type { CustomToastButton, CustomToastOptions } from './types'

const actionsFor = (
  actions: CustomToastButton[],
  options: CustomToastOptions,
  id: string | number
) => {
  if (actions.length === 0) return undefined
  const context = { id, variant: options.variant, toasterId: options.toasterId }
  return (
    <ToastActions
      actions={actions}
      placement={options.actionPlacement}
      onAction={action => runToastAction(action, context)}
    />
  )
}

export function customToast(
  title: ReactNode,
  options: CustomToastOptions = {}
) {
  const actions = limitActions(options.action)

  return sonnerToast.custom(
    id => (
      <Toast
        id={id}
        title={title}
        description={options.description}
        icon={options.icon}
        variant={options.variant}
        closable={options.closable}
        className={options.className}
        classNames={options.classNames}
        actionPlacement={options.actionPlacement}
        action={actionsFor(actions, options, id)}
        button={dismissingButton(options.button, id)}
        onClose={() => sonnerToast.dismiss(id)}
      />
    ),
    toSonnerOptions(options)
  )
}
