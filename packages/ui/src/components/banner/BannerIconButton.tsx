'use client'

import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Button } from '@/components/button'
import { Tooltip } from '@/components/tooltip'

interface BannerIconButtonProps extends Pick<
  ButtonHTMLAttributes<HTMLButtonElement>,
  | 'aria-expanded'
  | 'aria-controls'
  | 'className'
  | 'disabled'
  | 'id'
  | 'onClick'
> {
  label: string
  icon: ReactNode
  tooltip: ReactNode | false
  slot: 'close' | 'toggle'
}

export const BannerIconButton = ({
  label,
  icon,
  tooltip,
  slot,
  ...buttonProps
}: BannerIconButtonProps) => {
  const button = (
    <Button
      {...buttonProps}
      type="button"
      variant="ghost"
      size="xs"
      rounded="full"
      aria-label={label}
      data-slot={slot}
      icon={icon}
    />
  )
  if (tooltip === false || tooltip === null || tooltip === '') return button
  return (
    <Tooltip content={tooltip} delayDuration={300}>
      {button}
    </Tooltip>
  )
}
