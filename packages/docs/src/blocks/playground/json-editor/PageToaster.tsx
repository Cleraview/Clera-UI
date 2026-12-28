import { createPortal } from 'react-dom'
import { SonnerToaster } from '@ui/components/toast'
import { jsonEditorStyles as styles } from './styles'

interface PageToasterProps {
  id: string
}

export const PageToaster = ({ id }: PageToasterProps) =>
  createPortal(
    <SonnerToaster
      id={id}
      position="top-center"
      className={styles.pageToaster}
    />,
    document.body
  )
