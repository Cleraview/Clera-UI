'use client'

import type React from 'react'
import { FiAlertCircle, FiCheck, FiCheckCircle, FiLoader } from 'react-icons/fi'
import { cn } from '@clera/ui/utils'
import { DemoCursor } from '~/components/home/canvas/DemoCursor'
import { FieldText, WINDOW } from '~/components/home/scene/chrome'
import { useScene } from '~/components/home/scene/_hooks/useScene'
import type {
  SceneProps,
  SceneScript,
} from '~/components/home/scene/_hooks/useScene'
import { AppFrame, Card, NavList, Photo } from '../AppFrame'

interface SettingsState {
  focus: boolean
  email: string
  tail: string
  error: boolean
  weekly: boolean
  saving: boolean
  saved: boolean
}

const INITIAL: SettingsState = {
  focus: false,
  email: 'daniela@northwind.com',
  tail: '',
  error: false,
  weekly: false,
  saving: false,
  saved: false,
}

const FINAL: SettingsState = {
  ...INITIAL,
  email: 'daniela@northwind',
  tail: '.io',
  weekly: true,
  saved: true,
}

const SCRIPT: SceneScript<SettingsState> = async ({
  update,
  moveTo,
  click,
  dwell,
  type,
  zoom,
  unzoom,
}) => {
  await dwell(600)
  await zoom('profile', 1.6)
  await moveTo('email')
  await click()
  update({ focus: true, email: '' })
  await type('email', 'daniela@northwind', 50)
  update({ error: true })
  await dwell(900)
  await type('tail', '.io', 120)
  update({ error: false })
  await dwell(600)
  await zoom('notifications', 1.6)
  update({ focus: false })
  await moveTo('weekly')
  await click()
  update({ weekly: true })
  await dwell(500)
  await unzoom()
  await moveTo('save')
  await click()
  update({ saving: true })
  await dwell(700)
  update({ saving: false, saved: true })
  await dwell(1400)
}

const Toggle: React.FC<{ on: boolean; target?: string }> = ({ on, target }) => (
  <span
    data-demo-target={target}
    className={cn(
      'flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors duration-300',
      on ? 'bg-ds-primary-bold' : 'bg-ds-neutral-subtle-pressed'
    )}
  >
    <span
      className={cn(
        'size-4 rounded-full bg-ds-elevation-surface shadow-sm transition-[translate] duration-300',
        on && 'translate-x-4'
      )}
    />
  </span>
)

const Field: React.FC<{
  label: string
  target?: string
  focus?: boolean
  error?: string
  valid?: boolean
  children: React.ReactNode
}> = ({ label, target, focus, error, valid, children }) => (
  <span className="flex flex-col gap-1">
    <span className="text-ds-label-sm text-ds-default">{label}</span>
    <span
      data-demo-target={target}
      className={cn(
        'flex h-9 items-center gap-space-xs rounded-md border bg-ds-elevation-surface px-space-sm text-ds-label-md text-ds-default transition-[border-color,box-shadow] duration-200',
        error
          ? 'border-(--border-color-ds-destructive) ring-2 ring-(--border-color-ds-destructive)/25'
          : focus
            ? 'border-(--border-color-ds-focused) ring-2 ring-(--border-color-ds-focused)/25'
            : 'border-ds-default'
      )}
    >
      {children}
      {valid && <FiCheck className="ml-auto size-4 text-ds-success" />}
      {error && (
        <FiAlertCircle className="ml-auto size-4 text-ds-destructive" />
      )}
    </span>
    <span
      className={cn(
        'h-4 text-ds-label-xs text-ds-destructive transition-opacity duration-200',
        error ? 'opacity-100' : 'opacity-0'
      )}
    >
      {error}
    </span>
  </span>
)

const ALERTS = [
  ['Product updates', 'News about features and fixes', true],
  ['Weekly summary', 'A digest of your workspace every Monday', false],
  ['Mentions', 'When someone mentions you in a comment', true],
] as const

export const SettingsScene: React.FC<SceneProps> = ({ running }) => {
  const { stage, refs, state } = useScene(INITIAL, FINAL, SCRIPT, running)
  const email = state.email + state.tail

  return (
    <div ref={stage} className={cn(WINDOW, 'inset-0 origin-top-left')}>
      <AppFrame page="Settings" sidebar={<NavList active="Settings" />}>
        <div className="flex h-full flex-col gap-space-md p-space-lg">
          <div>
            <span className="text-ds-heading-xl text-ds-default">Settings</span>
            <span className="mt-space-sm flex gap-space-lg border-b border-ds-default text-ds-label-md">
              <span className="border-b-2 border-(--border-color-ds-brand) pb-space-xs text-ds-default">
                General
              </span>
              <span className="pb-space-xs text-ds-subtle">Security</span>
              <span className="pb-space-xs text-ds-subtle">Billing</span>
              <span className="pb-space-xs text-ds-subtle">Team</span>
            </span>
          </div>
          <div className="grid grid-cols-2 gap-space-md">
            <Card target="profile" className="flex flex-col gap-space-sm">
              <span className="flex items-center gap-space-sm">
                <Photo person="daniela" className="size-10" />
                <span className="flex flex-col">
                  <span className="text-ds-label-md text-ds-default">Profile</span>
                  <span className="text-ds-label-xs text-ds-subtle">
                    How others see you
                  </span>
                </span>
              </span>
              <Field label="Full name">Daniela Moore</Field>
              <Field
                label="Email"
                target="email"
                focus={state.focus}
                error={state.error ? 'Enter a full email address' : undefined}
                valid={state.tail.length === 3}
              >
                <FieldText
                  value={email}
                  placeholder="name@company.com"
                  focused={state.focus}
                />
              </Field>
            </Card>
            <Card target="notifications" className="flex flex-col gap-space-sm">
              <span className="flex flex-col">
                <span className="text-ds-label-md text-ds-default">
                  Notifications
                </span>
                <span className="text-ds-label-xs text-ds-subtle">
                  Choose what lands in your inbox
                </span>
              </span>
              {ALERTS.map(([label, hint, on]) => (
                <span
                  key={label}
                  className="flex items-center justify-between gap-space-sm border-t border-ds-default pt-space-sm"
                >
                  <span className="flex flex-col">
                    <span className="text-ds-label-sm text-ds-default">
                      {label}
                    </span>
                    <span className="text-ds-label-xs text-ds-subtle">{hint}</span>
                  </span>
                  <Toggle
                    on={label === 'Weekly summary' ? state.weekly : on}
                    target={label === 'Weekly summary' ? 'weekly' : undefined}
                  />
                </span>
              ))}
            </Card>
          </div>
          <div className="mt-auto flex items-center justify-end gap-space-sm border-t border-ds-default pt-space-md">
            <span className="rounded-md border border-ds-default bg-ds-elevation-surface px-space-md py-1.5 text-ds-label-md text-ds-default">
              Cancel
            </span>
            <span
              data-demo-target="save"
              className="flex items-center gap-space-xs rounded-md bg-ds-primary-bold px-space-md py-1.5 text-ds-label-md text-ds-inverse"
            >
              {state.saving && (
                <FiLoader className="size-3.5 motion-safe:animate-spin" />
              )}
              Save changes
            </span>
          </div>
        </div>
        <span
          className={cn(
            'absolute right-space-lg bottom-20 flex items-center gap-space-sm rounded-lg border border-ds-default bg-ds-elevation-surface px-space-md py-space-sm text-ds-label-md text-ds-default shadow-ds-elevation-overlay transition-[opacity,translate] duration-300',
            state.saved ? 'opacity-100' : 'translate-y-2 opacity-0'
          )}
        >
          <FiCheckCircle className="size-4 text-ds-success" />
          Settings saved
        </span>
      </AppFrame>
      <DemoCursor refs={refs} name="You" />
    </div>
  )
}
