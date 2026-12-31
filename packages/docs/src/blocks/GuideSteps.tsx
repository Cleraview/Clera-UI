import React from 'react'
import { cn } from '@ui/utils/tailwind'

export interface GuideStepsProps {
  children: React.ReactNode
  className?: string
}

export const GuideSteps: React.FC<GuideStepsProps> = ({
  children,
  className,
}) => (
  <ol
    className={cn(
      'my-space-xl! flex list-none! flex-col gap-space-xl p-0! [counter-reset:guide-step]',
      className
    )}
  >
    {children}
  </ol>
)

export interface GuideStepProps {
  title: string
  id?: string
  children: React.ReactNode
}

const STEP =
  'relative m-0! pl-12! text-ds-body-lg [counter-increment:guide-step] before:absolute before:top-0 before:left-0 before:flex before:size-8 before:items-center before:justify-center before:rounded-full before:bg-ds-primary-bold before:text-ds-label-md before:font-semibold before:text-ds-inverse before:content-[counter(guide-step)] after:absolute after:top-10 after:-bottom-space-lg after:left-4 after:w-px after:bg-(--border-color-ds-default) last:after:hidden'

export const GuideStep: React.FC<GuideStepProps> = ({
  title,
  id,
  children,
}) => (
  <li className={STEP}>
    <h3
      id={id}
      className="mt-0! mb-space-xs! pt-1 text-ds-heading-md! font-semibold text-ds-default"
    >
      {title}
    </h3>
    <div className="[&>p]:my-space-xs! [&>p]:text-ds-subtle">{children}</div>
  </li>
)
