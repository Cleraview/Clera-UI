'use client'

import type { ReactNode } from 'react'
import { styles } from '@/components/toolbar/styles'

interface ToolbarItemContentProps {
  icon?: ReactNode
  children?: ReactNode
}

export const ToolbarItemContent = ({
  icon,
  children,
}: ToolbarItemContentProps) => (
  <>
    {icon && (
      <span aria-hidden="true" className={styles.icon}>
        {icon}
      </span>
    )}
    {children}
  </>
)
