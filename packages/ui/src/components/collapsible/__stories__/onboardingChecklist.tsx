import type { ReactNode } from 'react'
import {
  RiCheckboxCircleFill,
  RiInformationFill,
  RiLoader4Line,
} from 'react-icons/ri'
import { Progress } from '@/components/progress'
import { cn } from '@/utils/tailwind'

type StepStatus = 'done' | 'active' | 'pending'

interface OnboardingStep {
  label: string
  status: StepStatus
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
  { label: 'Set up your first company', status: 'done' },
  { label: 'Connect your Twilio account', status: 'active' },
  { label: 'Add a phone number', status: 'pending' },
  { label: 'Adjust your preferences', status: 'pending' },
]

const STATUS_TEXT: Record<StepStatus, string> = {
  done: 'Done',
  active: 'In progress',
  pending: 'Not started',
}

const STATUS_ICONS: Record<StepStatus, ReactNode> = {
  done: <RiCheckboxCircleFill className="size-5 text-ds-success" />,
  active: (
    <RiLoader4Line className="size-5 text-ds-subtle motion-safe:animate-spin" />
  ),
  pending: <RiLoader4Line className="size-5 text-ds-subtlest" />,
}

const completedCount = (steps: OnboardingStep[]) =>
  steps.filter(step => step.status === 'done').length

export const OnboardingProgress = ({
  steps = ONBOARDING_STEPS,
}: {
  steps?: OnboardingStep[]
}) => {
  const done = completedCount(steps)
  return (
    <div className="flex items-center gap-space-sm">
      <Progress
        value={done}
        max={steps.length}
        size="sm"
        aria-label="Setup progress"
        formatValue={(value, max) => `${value} of ${max} steps done`}
        className="w-24"
      />
      <span
        aria-hidden
        className="text-ds-label-md text-ds-subtle tabular-nums"
      >
        {done}/{steps.length}
      </span>
    </div>
  )
}

export const OnboardingSteps = ({
  steps = ONBOARDING_STEPS,
}: {
  steps?: OnboardingStep[]
}) => (
  <div className="flex flex-col gap-space-sm">
    <ul className="flex flex-col gap-space-sm">
      {steps.map(step => (
        <li key={step.label} className="flex items-center gap-space-sm">
          <span aria-hidden className="inline-flex shrink-0">
            {STATUS_ICONS[step.status]}
          </span>
          <span
            className={cn(
              'text-ds-body-md',
              step.status === 'active' ? 'text-ds-default' : 'text-ds-subtle'
            )}
          >
            {step.label}
            <span className="sr-only">, {STATUS_TEXT[step.status]}</span>
          </span>
        </li>
      ))}
    </ul>
    <p className="flex items-start gap-space-xs border-t border-ds-default pt-space-sm text-ds-body-sm text-ds-subtle">
      <span aria-hidden className="flex h-lh shrink-0 items-center">
        <RiInformationFill className="size-4" />
      </span>
      Select the logo to return to the welcome page.
    </p>
  </div>
)
