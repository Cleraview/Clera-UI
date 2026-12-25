import Link from 'next/link'
import type React from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { cn } from '@clera/ui/utils'
import { focusRing } from '~/components/layout/styles'
import { ErrorNode, errorActionClass } from '~/components/errors/ErrorNode'
import { errorTiming } from '~/components/errors/_utils/errorTiming'

export const HomeNode: React.FC<{ start: number }> = ({ start }) => (
  <ErrorNode start={start}>
    <Link
      href="/"
      style={errorTiming(start)}
      className={cn(errorActionClass, focusRing)}
    >
      Get me outta here
      <span className="sr-only">, go to the home page</span>
      <FiArrowRight
        aria-hidden
        className="size-4 transition-transform duration-200 group-hover/action:translate-x-0.5 motion-reduce:transition-none"
      />
    </Link>
  </ErrorNode>
)
