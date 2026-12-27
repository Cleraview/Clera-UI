'use client'

import type { ReactElement } from 'react'
import { Tooltip } from '@/components/tooltip'
import { useToolbar } from '@/contexts/toolbar/ToolbarContext'
import { styles } from '@/components/toolbar/styles'

interface ToolbarTooltipProps {
  label?: string
  shortcut?: string
  children: ReactElement
}

export const ToolbarTooltip = ({
  label,
  shortcut,
  children,
}: ToolbarTooltipProps) => {
  const { tooltipSide } = useToolbar('Toolbar item')
  if (!label && !shortcut) return children
  return (
    <Tooltip
      side={tooltipSide}
      delayDuration={300}
      content={
        <span className={styles.tooltip}>
          {label}
          {shortcut && <kbd className={styles.shortcut}>{shortcut}</kbd>}
        </span>
      }
    >
      {children}
    </Tooltip>
  )
}
