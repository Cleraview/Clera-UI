import React from 'react'
import { FiCheckCircle, FiXCircle } from 'react-icons/fi'
import { Card } from '@ui/components/card'
import { cn } from '@ui/utils/tailwind'

export interface UsageSceneProps {
  children: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  label?: string
  className?: string
  contentClassName?: string
}

export const UsageScene: React.FC<UsageSceneProps> = ({
  children,
  title,
  description,
  label,
  className,
  contentClassName,
}) => (
  <figure
    data-usage-scene=""
    className={cn(
      'sb-unstyled my-space-lg! flex flex-col gap-space-sm',
      className
    )}
  >
    <div className="overflow-hidden rounded-lg border border-ds-default bg-ds-elevation-surface">
      <div className="flex items-center gap-space-sm border-b border-ds-default bg-ds-elevation-surface-sunken px-space-md py-space-sm">
        <span aria-hidden className="flex gap-space-xs">
          <span className="size-2.5 rounded-full bg-ds-neutral-bold opacity-40" />
          <span className="size-2.5 rounded-full bg-ds-neutral-bold opacity-40" />
          <span className="size-2.5 rounded-full bg-ds-neutral-bold opacity-40" />
        </span>
        {label ? (
          <span className="text-body-sm text-ds-subtle">{label}</span>
        ) : null}
      </div>
      <div inert className={cn('p-space-lg', contentClassName)}>
        {children}
      </div>
    </div>
    {title || description ? (
      <figcaption className="text-body-md text-ds-subtle">
        {title ? (
          <span className="font-semibold text-ds-default">{title}. </span>
        ) : null}
        {description}
      </figcaption>
    ) : null}
  </figure>
)

UsageScene.displayName = 'UsageScene'

export interface DoDontProps {
  children: React.ReactNode
  className?: string
}

export const DoDont: React.FC<DoDontProps> = ({ children, className }) => (
  <div
    data-do-dont=""
    className={cn('sb-unstyled @container my-space-lg!', className)}
  >
    <div className="grid grid-cols-1 gap-space-md @xl:grid-cols-2">
      {children}
    </div>
  </div>
)

DoDont.displayName = 'DoDont'

export interface GuidanceCardProps {
  children: React.ReactNode
  caption: React.ReactNode
  className?: string
  previewClassName?: string
}

const tones = {
  do: {
    label: 'Do',
    icon: FiCheckCircle,
    text: 'text-ds-success',
    bar: 'bg-ds-success-bold',
  },
  dont: {
    label: "Don't",
    icon: FiXCircle,
    text: 'text-ds-destructive',
    bar: 'bg-ds-destructive-bold',
  },
}

const GuidanceCard: React.FC<
  GuidanceCardProps & { tone: keyof typeof tones }
> = ({ children, caption, tone, className, previewClassName }) => {
  const { label, icon: Icon, text, bar } = tones[tone]
  return (
    <Card
      data-guidance={tone}
      padding="md"
      className={cn(
        'flex flex-col border border-ds-default bg-ds-elevation-surface-sunken',
        className
      )}
    >
      <Card.Content className="flex h-full flex-col gap-space-md">
        <div
          inert
          className={cn(
            'flex min-h-40 flex-1 items-center justify-center rounded-md border border-ds-default bg-ds-elevation-surface p-space-lg',
            previewClassName
          )}
        >
          {children}
        </div>
        <span aria-hidden className={cn('h-1 w-full rounded-full', bar)} />
        <div className="flex flex-col gap-space-xs">
          <span
            className={cn(
              'flex items-center gap-space-xs text-label-md font-semibold',
              text
            )}
          >
            <Icon aria-hidden />
            {label}
          </span>
          <p className="m-0 text-body-md text-ds-default">{caption}</p>
        </div>
      </Card.Content>
    </Card>
  )
}

export const Do: React.FC<GuidanceCardProps> = props => (
  <GuidanceCard {...props} tone="do" />
)

Do.displayName = 'Do'

export const Dont: React.FC<GuidanceCardProps> = props => (
  <GuidanceCard {...props} tone="dont" />
)

Dont.displayName = 'Dont'
