'use client'

import type React from 'react'
import { FiRotateCw } from 'react-icons/fi'
import { cn } from '@clera/ui/utils'
import { focusRing } from '~/components/layout/styles'
import { ErrorNode, errorActionClass } from '~/components/errors/ErrorNode'
import { errorTiming } from '~/components/errors/_utils/errorTiming'

export const ReloadNode: React.FC<{ start: number }> = ({ start }) => (
  <ErrorNode start={start}>
    <button
      type="button"
      onClick={() => window.location.reload()}
      style={errorTiming(start)}
      className={cn(errorActionClass, focusRing)}
    >
      Run it back
      <span className="sr-only">, reload the page</span>
      <FiRotateCw
        aria-hidden
        className="size-4 transition-transform duration-300 group-hover/action:rotate-90 motion-reduce:transition-none"
      />
    </button>
  </ErrorNode>
)
