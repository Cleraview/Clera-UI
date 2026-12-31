'use client'

import type React from 'react'
import { FiCheck, FiCheckCircle, FiChevronDown, FiPlus } from 'react-icons/fi'
import { LuHouse } from 'react-icons/lu'
import { AnimatedNumber, Avatar, Badge } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { DemoCursor } from '~/components/home/canvas/DemoCursor'
import {
  AppSidebar,
  FieldText,
  WINDOW,
  WindowBar,
} from '~/components/home/scene/chrome'
import { useScene } from '~/components/home/scene/_hooks/useScene'
import type {
  SceneProps,
  SceneScript,
} from '~/components/home/scene/_hooks/useScene'

const STATS = [
  { label: 'Active', value: 24 },
  { label: 'At risk', value: 3 },
  { label: 'Shipped', value: 128 },
]

const BARS = {
  week: [38, 54, 46, 70, 62, 84, 96],
  month: [72, 64, 88, 58, 94, 76, 82],
}

const ROWS = [
  {
    name: 'Ada Lovelace',
    project: 'Checkout redesign',
    status: 'On track',
    variant: 'success',
  },
  {
    name: 'Grace Hopper',
    project: 'Billing migration',
    status: 'At risk',
    variant: 'warning',
  },
  {
    name: 'Alan Turing',
    project: 'Search filters',
    status: 'Review',
    variant: 'info',
  },
  {
    name: 'Katherine Johnson',
    project: 'Usage reports',
    status: 'On track',
    variant: 'success',
  },
  {
    name: 'Hedy Lamarr',
    project: 'Team invites',
    status: 'Review',
    variant: 'info',
  },
] as const

const NEW_PROJECT = 'Onboarding flow'

const OWNERS = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing']

const STATUSES = [
  { label: 'On track', variant: 'success' },
  { label: 'At risk', variant: 'warning' },
  { label: 'Review', variant: 'info' },
] as const

interface BuildState {
  dialog: boolean
  focus: 'name' | null
  name: string
  ownerOpen: boolean
  owner: string | null
  status: string | null
  created: boolean
  range: 'week' | 'month'
  stats: boolean
  chart: boolean
  rows: number
  scrolled: boolean
  toast: boolean
}

const INITIAL: BuildState = {
  dialog: false,
  focus: null,
  name: '',
  ownerOpen: false,
  owner: null,
  status: null,
  created: false,
  range: 'week',
  stats: false,
  chart: false,
  rows: 0,
  scrolled: false,
  toast: false,
}

const FINAL: BuildState = {
  dialog: false,
  focus: null,
  name: NEW_PROJECT,
  ownerOpen: false,
  owner: 'Grace Hopper',
  status: 'On track',
  created: true,
  range: 'month',
  stats: true,
  chart: true,
  rows: ROWS.length,
  scrolled: false,
  toast: true,
}

const SCRIPT: SceneScript<BuildState> = async ({
  update,
  moveTo,
  click,
  dwell,
  type,
  shows,
}) => {
  await dwell(900)
  update({ stats: true })
  await dwell(1200)
  update({ chart: true })
  await dwell(1600)
  for (let rows = 1; rows <= ROWS.length; rows += 1) {
    update({ rows })
    await dwell(380)
  }
  await dwell(700)
  update({ scrolled: true })
  await dwell(1600)
  if (shows('month')) {
    await moveTo('month')
    await dwell(300)
    await click()
    update({ range: 'month' })
    await dwell(1800)
  }
  await moveTo('new')
  await dwell(300)
  await click()
  update({ dialog: true })
  await dwell(900)
  await moveTo('name')
  await click()
  update({ focus: 'name' })
  await dwell(300)
  await type('name', NEW_PROJECT, 80)
  await dwell(500)
  update({ focus: null })
  await moveTo('owner')
  await click()
  update({ ownerOpen: true })
  await dwell(800)
  await moveTo('owner-1')
  await dwell(200)
  await click()
  update({ owner: OWNERS[1], ownerOpen: false })
  await dwell(700)
  await moveTo('status-0')
  await click()
  update({ status: STATUSES[0].label })
  await dwell(800)
  await moveTo('create')
  await dwell(250)
  await click()
  update({ dialog: false, created: true, scrolled: false })
  await dwell(500)
  update({ toast: true })
  await dwell(3200)
}

const REWIND: SceneScript<BuildState> = async ({
  update,
  moveTo,
  click,
  dwell,
  shows,
}) => {
  update({ toast: false })
  await dwell(500)
  if (shows('week')) {
    await moveTo('week')
    await dwell(250)
    await click()
    update({ range: 'week' })
    await dwell(900)
  }
  update({ created: false })
  await dwell(300)
  for (let rows = ROWS.length - 1; rows >= 0; rows -= 1) {
    update({ rows })
    await dwell(160)
  }
  update({ chart: false })
  await dwell(900)
  update({ stats: false })
  await dwell(1000)
}

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => (
  <div className="flex flex-col gap-1">
    <span className="text-ds-label-sm font-semibold text-ds-default">{label}</span>
    {children}
  </div>
)

const ProjectDialog: React.FC<{ state: BuildState }> = ({ state }) => (
  <div className="absolute inset-0 z-10 flex items-start justify-center bg-ds-neutral-bold/25 pt-space-xs motion-safe:animate-ds-fade-in sm:pt-space-2xl sm:pr-10">
    <div className="flex w-[min(21rem,88%)] flex-col gap-space-sm sm:gap-space-md rounded-xl border border-ds-default bg-ds-elevation-surface p-space-md shadow-ds-elevation-overlay motion-safe:animate-ds-scale-in sm:p-space-lg">
      <p className="text-ds-heading-md text-ds-default">New project</p>
      <Field label="Name">
        <span
          data-demo-target="name"
          className={cn(
            'flex h-9 items-center rounded-md border px-space-sm text-ds-body-sm text-ds-default',
            state.focus === 'name'
              ? 'border-ds-focused ring-2 ring-(--border-color-ds-focused)/30'
              : 'border-ds-input'
          )}
        >
          <FieldText
            value={state.name}
            placeholder="Project name"
            focused={state.focus === 'name'}
          />
        </span>
      </Field>
      <Field label="Owner">
        <div className="relative">
          <span
            data-demo-target="owner"
            className={cn(
              'flex h-9 items-center gap-space-sm rounded-md border px-space-sm text-ds-body-sm',
              state.ownerOpen ? 'border-ds-focused' : 'border-ds-input'
            )}
          >
            {state.owner ? (
              <>
                <Avatar name={state.owner} size="xs" />
                <span className="text-ds-default">{state.owner}</span>
              </>
            ) : (
              <span className="text-ds-subtle">Select an owner</span>
            )}
            <FiChevronDown className="ml-auto size-4 text-ds-subtle" />
          </span>
          {state.ownerOpen && (
            <ul className="absolute inset-x-0 top-[calc(100%+4px)] z-10 flex list-none flex-col rounded-md border border-ds-default bg-ds-elevation-surface p-1 shadow-ds-elevation-overlay motion-safe:animate-ds-scale-in">
              {OWNERS.map((owner, index) => (
                <li
                  key={owner}
                  data-demo-target={`owner-${index}`}
                  className="flex items-center gap-space-sm rounded-sm px-space-sm py-1.5 text-ds-body-sm text-ds-default"
                >
                  <Avatar name={owner} size="xs" />
                  {owner}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Field>
      <Field label="Status">
        <div className="flex flex-wrap gap-space-xs">
          {STATUSES.map((status, index) => (
            <span
              key={status.label}
              data-demo-target={`status-${index}`}
              className={cn(
                'flex items-center gap-1 rounded-full border px-space-sm py-0.5 text-ds-label-sm transition-colors',
                state.status === status.label
                  ? 'border-ds-success bg-ds-success text-ds-success'
                  : 'border-ds-default text-ds-subtle'
              )}
            >
              {state.status === status.label && <FiCheck className="size-3" />}
              {status.label}
            </span>
          ))}
        </div>
      </Field>
      <div className="flex justify-end gap-space-sm pt-space-xs">
        <span className="rounded-md border border-ds-default px-space-md py-1.5 text-ds-label-sm text-ds-default">
          Cancel
        </span>
        <span
          data-demo-target="create"
          className="rounded-md bg-ds-primary-bold px-space-md py-1.5 text-ds-label-sm font-semibold text-ds-inverse"
        >
          Create
        </span>
      </div>
    </div>
  </div>
)

export const BuildScene: React.FC<SceneProps> = ({ running }) => {
  const { stage, refs, state } = useScene(
    INITIAL,
    FINAL,
    SCRIPT,
    running,
    REWIND
  )

  return (
    <div ref={stage} className="absolute inset-0">
      <div
        className={cn(
          WINDOW,
          'top-14 right-[5%] -bottom-10 left-[5%] sm:-right-10 sm:left-[8%]'
        )}
      >
        <WindowBar title="Projects" icon={LuHouse} />
        <div className="flex min-h-0 flex-1">
          <AppSidebar active={0} />
          <div className="flex min-w-0 flex-1 flex-col gap-space-md p-space-md sm:p-space-lg sm:pr-14">
            <div className="flex items-center justify-between gap-space-md">
              <p className="text-ds-heading-md">Projects</p>
              <span
                data-demo-target="new"
                className="inline-flex items-center gap-space-xs rounded-md bg-ds-primary-bold px-space-sm py-1.5 text-ds-label-sm font-semibold text-ds-inverse"
              >
                <FiPlus className="size-3.5" />
                New project
              </span>
            </div>
            <div className="-mr-space-md flex gap-space-sm sm:mr-0 sm:grid sm:grid-cols-3">
              {STATS.map(stat => (
                <div
                  key={stat.label}
                  className="w-32 shrink-0 rounded-lg bg-ds-elevation-surface-sunken p-space-sm sm:w-auto sm:p-space-md"
                >
                  <p className="text-ds-body-sm text-ds-subtle">{stat.label}</p>
                  <AnimatedNumber
                    value={state.stats ? stat.value : 0}
                    className="mt-1 text-ds-heading-xl text-ds-default"
                  />
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-ds-default p-space-sm max-sm:hidden sm:p-space-md">
              <div className="flex items-center justify-between gap-space-sm">
                <p className="text-ds-label-sm text-ds-subtle">Tasks done</p>
                <div className="flex rounded-md bg-ds-elevation-surface-sunken p-0.5 text-ds-label-sm">
                  {(['week', 'month'] as const).map(range => (
                    <span
                      key={range}
                      data-demo-target={range}
                      className={cn(
                        'rounded-sm px-space-sm py-0.5 capitalize transition-colors',
                        state.range === range
                          ? 'bg-ds-elevation-surface text-ds-default shadow-sm'
                          : 'text-ds-subtle'
                      )}
                    >
                      {range}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-space-sm flex h-20 items-end gap-space-xs">
                {BARS[state.range].map((height, index) => (
                  <span
                    key={`bar-${index + 1}`}
                    className="flex-1 origin-bottom rounded-t-sm bg-ds-primary-bold transition-[transform,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    style={{
                      height: `${height}%`,
                      transform: `scaleY(${state.chart ? 1 : 0})`,
                      transitionDelay: `${index * 60}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="relative h-[6.75rem] overflow-hidden">
              <ul
                className="flex list-none flex-col divide-y divide-ds-default transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
                style={{
                  transform: state.scrolled
                    ? 'translateY(-4.5rem)'
                    : 'translateY(0)',
                }}
              >
                {state.created && (
                  <li className="flex h-[2.25rem] items-center gap-space-sm motion-safe:animate-ds-slide-in">
                    <Avatar name={state.owner ?? OWNERS[1]} size="xs" />
                    <span className="flex-1 truncate text-ds-body-sm font-semibold text-ds-default">
                      {state.name}
                    </span>
                    <Badge variant="success" size="sm" rounded="full">
                      {state.status ?? STATUSES[0].label}
                    </Badge>
                  </li>
                )}
                {ROWS.slice(0, state.rows).map(row => (
                  <li
                    key={row.project}
                    className="flex h-[2.25rem] items-center gap-space-sm motion-safe:animate-ds-slide-in"
                  >
                    <Avatar name={row.name} size="xs" />
                    <span className="flex-1 truncate text-ds-body-sm text-ds-default">
                      {row.project}
                    </span>
                    <Badge variant={row.variant} size="sm" rounded="full">
                      {row.status}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {state.dialog && <ProjectDialog state={state} />}
        {state.toast && (
          <div className="absolute inset-x-0 top-space-2xl z-20 mx-auto flex w-fit items-center gap-space-sm whitespace-nowrap rounded-lg border border-ds-default bg-ds-elevation-surface px-space-md py-space-sm shadow-ds-elevation-overlay motion-safe:animate-ds-slide-in">
            <FiCheckCircle className="size-4 shrink-0 text-ds-success" />
            <span className="text-ds-label-md text-ds-default">
              Project created
            </span>
          </div>
        )}
      </div>
      <DemoCursor refs={refs} name="You" />
    </div>
  )
}
