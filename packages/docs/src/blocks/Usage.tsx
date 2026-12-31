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
    <div
      data-theme="light"
      className="overflow-hidden rounded-lg border border-ds-default bg-ds-elevation-surface text-ds-default"
    >
      <div className="flex items-center gap-space-sm border-b border-ds-default bg-ds-elevation-surface-sunken px-space-md py-space-sm">
        <span aria-hidden className="flex gap-space-xs">
          <span className="size-2.5 rounded-full bg-ds-neutral-bold opacity-40" />
          <span className="size-2.5 rounded-full bg-ds-neutral-bold opacity-40" />
          <span className="size-2.5 rounded-full bg-ds-neutral-bold opacity-40" />
        </span>
        {label ? (
          <span className="text-ds-body-sm text-ds-subtle">{label}</span>
        ) : null}
      </div>
      <div inert className={cn('p-space-lg', contentClassName)}>
        {children}
      </div>
    </div>
    {title || description ? (
      <figcaption className="text-ds-body-md text-ds-subtle">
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
    line: 'border-b-ds-success',
    tint: 'bg-ds-success-bold/10',
  },
  dont: {
    label: "Don't",
    icon: FiXCircle,
    text: 'text-ds-destructive',
    line: 'border-b-ds-destructive',
    tint: 'bg-ds-destructive-bold/10',
  },
}

const GuidanceCard: React.FC<
  GuidanceCardProps & { tone: keyof typeof tones }
> = ({ children, caption, tone, className, previewClassName }) => {
  const { label, icon: Icon, text, line, tint } = tones[tone]
  return (
    <Card
      data-guidance={tone}
      padding={null}
      className={cn(
        'row-span-2 grid grid-rows-subgrid gap-0 border-0 bg-transparent shadow-none',
        className
      )}
    >
      <Card.Content className="contents">
        <div
          inert
          data-theme="light"
          className={cn(
            'flex min-h-40 items-center justify-center rounded-t-md border-b-4 bg-ds-elevation-surface-sunken p-space-lg text-ds-default',
            line,
            previewClassName
          )}
        >
          {children}
        </div>
        <div
          className={cn(
            'flex flex-col gap-space-xs rounded-b-md p-space-md',
            tint
          )}
        >
          <span
            className={cn(
              'flex items-center gap-space-xs text-ds-label-md font-semibold',
              text
            )}
          >
            <Icon aria-hidden />
            {label}
          </span>
          <p className="m-0 text-ds-body-md text-ds-default">{caption}</p>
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
