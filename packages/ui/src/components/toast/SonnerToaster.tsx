import { Toaster } from 'sonner'
import type { ToastPosition } from './types'
import { toastStyles } from './styles'

const TOASTER_CLASS_NAMES = {
  description: toastStyles.description,
  actionButton: toastStyles.action,
  closeButton: toastStyles.close,
}

interface SonnerToasterProps {
  id?: string
  richColors?: boolean
  position?: ToastPosition
  className?: string
}

export const SonnerToaster: React.FC<SonnerToasterProps> = ({
  id,
  richColors = false,
  position = 'bottom-right',
  className,
}) => (
  <Toaster
    id={id}
    position={position}
    className={className}
    toastOptions={{ classNames: TOASTER_CLASS_NAMES }}
    richColors={richColors}
  />
)
