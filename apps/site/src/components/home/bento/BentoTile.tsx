import Link from 'next/link'
import type React from 'react'
import { Card } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { ComingSoonBadge } from '~/components/layout/ComingSoonBadge'

export interface BentoTileProps {
  title: string
  icon: React.ReactNode
  href?: string
  className?: string
  previewClassName?: string
  children: React.ReactNode
}

export const BentoTile: React.FC<BentoTileProps> = ({
  title,
  icon,
  href,
  className,
  previewClassName,
  children,
}) => (
  <Card
    bordered
    roundedSize="lg"
    padding="lg"
    paddingAxis="all"
    link={href ?? null}
    linkAs={Link}
    linkLabel={title}
    className={cn(
      'flex h-full flex-col bg-ds-elevation-surface-sunken',
      className
    )}
  >
    <Card.Content className="flex flex-1 flex-col">
      <div className="flex items-center gap-space-md">
        <span
          aria-hidden
          className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ds-neutral-bold text-ds-inverse [&>svg]:size-6"
        >
          {icon}
        </span>
        <h3
          className={cn(
            'text-ds-heading-xl text-ds-default',
            href &&
              'decoration-2 underline-offset-4 group-hover/card:underline group-has-[>a:focus-visible]/card:underline'
          )}
        >
          {title}
        </h3>
        {href ? null : <ComingSoonBadge />}
      </div>
      <div
        aria-hidden
        inert
        className={cn(
          'pointer-events-none relative -mr-space-lg -mb-space-lg mt-space-lg min-h-56 flex-1 overflow-hidden select-none',
          previewClassName
        )}
      >
        {children}
      </div>
    </Card.Content>
  </Card>
)
