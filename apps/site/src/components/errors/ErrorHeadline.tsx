'use client'

import type React from 'react'
import { cn } from '@clera/ui/utils'
import { useRandomPick } from '~/components/errors/_hooks/useRandomPick'

export const ErrorHeadline: React.FC<{ messages: string[] }> = ({
  messages,
}) => {
  const { item, ready } = useRandomPick(messages)
  return (
    <span
      className={cn(
        'transition-opacity duration-300 motion-reduce:transition-none',
        !ready && 'opacity-0'
      )}
    >
      {item}
    </span>
  )
}
