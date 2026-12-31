import type React from 'react'
import { FiAlertCircle, FiCheck, FiUserPlus } from 'react-icons/fi'
import { cn } from '@clera/ui/utils'
import { WINDOW, WindowBar } from '~/components/home/scene/chrome'

export type FormTarget = 'heading' | 'name' | 'email' | 'updates' | 'submit'

export interface SignupFormProps {
  name: string
  email: string
  updates: boolean
  invalid?: boolean
  focus?: FormTarget | null
  submitted?: boolean
  bar?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  theme?: 'light' | 'dark'
  view?: string
}

const FIELD =
  'flex h-10 items-center rounded-md border bg-ds-elevation-surface px-space-sm text-ds-body-sm text-ds-default transition-[box-shadow,border-color] duration-200'

const RING =
  'ring-2 ring-(--border-color-ds-focused) ring-offset-2 ring-offset-(--background-color-ds-elevation-surface)'

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-ds-label-sm font-semibold text-ds-default">
    {children}
    <span className="text-ds-destructive"> *</span>
  </span>
)

export const SignupForm: React.FC<SignupFormProps> = ({
  name,
  email,
  updates,
  invalid = false,
  focus = null,
  submitted = false,
  bar,
  className,
  style,
  theme,
  view,
}) => (
  <div
    data-theme={theme}
    data-contrast-view={view}
    style={style}
    className={cn(WINDOW, 'text-ds-default', className)}
  >
    <WindowBar title="Create account" icon={FiUserPlus}>
      {bar}
    </WindowBar>
    <div className="flex flex-col gap-space-md p-space-lg">
      <p
        data-demo-target="heading"
        data-contrast-text
        className="w-fit text-ds-heading-md text-ds-default"
      >
        Create your account
      </p>
      <div className="flex flex-col gap-1">
        <Label>Name</Label>
        <span
          data-demo-target="name"
          className={cn(FIELD, 'border-ds-default', focus === 'name' && RING)}
        >
          {name}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <Label>Email</Label>
        <span
          data-demo-target="email"
          className={cn(
            FIELD,
            invalid
              ? 'border-(--border-color-ds-destructive)'
              : 'border-ds-default',
            focus === 'email' && RING
          )}
        >
          {email}
        </span>
        {invalid ? (
          <span className="flex items-start gap-1 text-ds-label-sm text-ds-destructive">
            <FiAlertCircle className="mt-px size-3.5 shrink-0" />
            Enter a valid email, like name@example.com
          </span>
        ) : null}
      </div>
      <span
        data-demo-target="updates"
        className={cn(
          'flex w-fit items-center gap-space-xs rounded-sm text-ds-body-sm text-ds-default transition-shadow duration-200',
          focus === 'updates' && RING
        )}
      >
        <span
          className={cn(
            'flex size-4 items-center justify-center rounded-sm border transition-colors duration-200',
            updates
              ? 'border-transparent bg-ds-primary-bold text-ds-inverse'
              : 'border-ds-bold bg-ds-elevation-surface'
          )}
        >
          {updates ? <FiCheck className="size-3" strokeWidth={3} /> : null}
        </span>
        Email me product updates
      </span>
      <span
        data-demo-target="submit"
        className={cn(
          'flex h-10 items-center justify-center gap-space-xs rounded-md text-ds-label-md font-semibold transition-[background-color,box-shadow] duration-200',
          submitted
            ? 'bg-ds-success-bold text-ds-inverse'
            : 'bg-ds-primary-bold text-ds-inverse',
          focus === 'submit' && RING
        )}
      >
        {submitted ? (
          <>
            <FiCheck className="size-4" strokeWidth={3} />
            Account created
          </>
        ) : (
          'Create account'
        )}
      </span>
    </div>
  </div>
)
