import { AiOutlineLoading3Quarters } from 'react-icons/ai'
import { MdCheckCircle, MdErrorOutline } from 'react-icons/md'
import { toast as sonnerToast } from 'sonner'
import { Toast } from '@/components/toast/Toast'
import type { ElementVariant } from '@/components/_core/element-config'
import type {
  CustomToastButton,
  ToastStateContent,
} from '@/components/toast/types'

const SETTLED_DURATION = 4000

export interface ToastActionContext {
  id: string | number
  variant?: ElementVariant
  toasterId?: string
}

type SettledState = 'success' | 'error'

const SETTLED_LOOK: Record<
  SettledState,
  { icon: React.ReactNode; variant: ElementVariant }
> = {
  success: {
    icon: <MdCheckCircle aria-label="Success" />,
    variant: 'success',
  },
  error: {
    icon: <MdErrorOutline aria-label="Error" />,
    variant: 'destructive',
  },
}

const hasAsyncStates = (action: CustomToastButton) =>
  Boolean(action.loading || action.success || action.error)

const resolveContent = (
  content: ToastStateContent | ((value: unknown) => ToastStateContent),
  value: unknown
) => (typeof content === 'function' ? content(value) : content)

const showLoading = (
  loading: ToastStateContent,
  { id, variant, toasterId }: ToastActionContext
) =>
  sonnerToast.custom(
    () => (
      <Toast
        id={id}
        title={loading.title}
        description={loading.description}
        icon={
          <AiOutlineLoading3Quarters
            className="animate-spin motion-reduce:animate-[spin_1.5s_linear_infinite]"
            aria-label="Loading"
          />
        }
        variant={variant}
        closable={false}
      />
    ),
    { id, duration: Infinity, toasterId }
  )

const showSettled = (
  state: SettledState,
  content: ToastStateContent,
  { id, toasterId }: ToastActionContext
) =>
  sonnerToast.custom(
    () => (
      <Toast
        id={id}
        title={content.title}
        description={content.description}
        icon={SETTLED_LOOK[state].icon}
        variant={SETTLED_LOOK[state].variant}
        onClose={() => sonnerToast.dismiss(id)}
      />
    ),
    { id, duration: SETTLED_DURATION, toasterId }
  )

export const runToastAction = async (
  action: CustomToastButton,
  context: ToastActionContext
) => {
  if (!hasAsyncStates(action)) {
    action.onClick?.()
    sonnerToast.dismiss(context.id)
    return
  }
  if (action.loading) showLoading(action.loading, context)
  try {
    const result = await Promise.resolve(action.onClick?.())
    if (!action.success) {
      sonnerToast.dismiss(context.id)
      return
    }
    showSettled('success', resolveContent(action.success, result), context)
  } catch (error) {
    if (!action.error) {
      sonnerToast.dismiss(context.id)
      return
    }
    showSettled('error', resolveContent(action.error, error), context)
  }
}
