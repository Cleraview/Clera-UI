import { Fragment, type ReactNode } from 'react'
import { Affix } from '@/components/affix'
import { Button } from '@/components/button'
import { cn } from '@/utils/tailwind'

interface ScrollPanelProps {
  label: string
  children: ReactNode
  className?: string
}

export function ScrollPanel({ label, children, className }: ScrollPanelProps) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn(
        'h-72 w-full max-w-md overflow-y-auto rounded-md border border-ds-default bg-ds-elevation-surface focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused)',
        className
      )}
    >
      {children}
    </div>
  )
}

const SETTINGS = [
  ['Display name', 'Shown next to your comments.'],
  ['Email', 'Where we send receipts and alerts.'],
  ['Language', 'Used for menus and emails.'],
  ['Time zone', 'Used for due dates and reminders.'],
  ['Notifications', 'Choose what reaches you, and when.'],
  ['Connected apps', 'Tools that can read your projects.'],
  ['Sessions', 'Devices that are signed in now.'],
]

export function SettingsList() {
  return (
    <dl className="flex flex-col divide-y divide-(--border-color-ds-default) px-space-md">
      {SETTINGS.map(([name, description]) => (
        <div key={name} className="py-space-sm">
          <dt className="text-ds-label-md font-semibold text-ds-default">
            {name}
          </dt>
          <dd className="text-ds-body-md text-ds-subtle">{description}</dd>
        </div>
      ))}
    </dl>
  )
}

export const BAR =
  'flex items-center justify-between gap-space-sm bg-ds-elevation-surface px-space-md py-space-sm transition-shadow duration-200 motion-reduce:transition-none data-stuck:shadow-ds-elevation-overlay data-stuck:ring-1 data-stuck:ring-(--border-color-ds-default)'

export function SaveBarScene() {
  return (
    <ScrollPanel label="Settings form" className="mx-auto">
      <SettingsList />
      <Affix side="bottom" className={BAR}>
        <span className="text-ds-body-md text-ds-subtle">Unsaved changes</span>
        <Button size="sm">Save</Button>
      </Affix>
    </ScrollPanel>
  )
}

const STEPS = [
  'Create a project',
  'Invite your team',
  'Import your tasks',
  'Pick a view',
  'Set due dates',
  'Share the plan',
  'Review each week',
  'Archive what is done',
]

export function SideSummaryScene() {
  return (
    <ScrollPanel label="Guide" className="mx-auto max-w-xl">
      <div className="grid grid-cols-[1fr_9rem] gap-space-lg p-space-md">
        <ol className="flex list-decimal flex-col gap-space-xl ps-5 text-ds-body-md text-ds-default">
          {STEPS.map(step => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <Affix className="flex flex-col gap-space-xs self-start rounded-md bg-ds-neutral p-space-sm">
          <span className="text-ds-label-md font-semibold text-ds-default">
            8 steps
          </span>
          <span className="text-ds-body-sm text-ds-subtle">
            About 20 minutes
          </span>
        </Affix>
      </div>
    </ScrollPanel>
  )
}

export function SlimBarPreview() {
  return (
    <ScrollPanel label="Short bar" className="h-52">
      <Affix className={BAR}>
        <span className="text-ds-label-md font-semibold text-ds-default">
          Settings
        </span>
        <Button size="sm">Save</Button>
      </Affix>
      <SettingsList />
    </ScrollPanel>
  )
}

export function TallBarPreview() {
  return (
    <ScrollPanel label="Tall bar" className="h-52">
      <Affix className={cn(BAR, 'flex-col items-start')}>
        <span className="text-ds-heading-md font-semibold text-ds-default">
          Settings
        </span>
        <span className="text-ds-body-md text-ds-subtle">
          Change your profile, your alerts and the apps that can read your
          projects.
        </span>
        <Button size="sm">Save</Button>
      </Affix>
      <SettingsList />
    </ScrollPanel>
  )
}

const HEADING_HEIGHT = 40

const CHAPTERS = [
  {
    title: 'Plan',
    points: ['Write down the goal.', 'Agree on the scope.', 'Pick a date.'],
  },
  {
    title: 'Design',
    points: ['Sketch two options.', 'Test them with users.', 'Choose one.'],
  },
  {
    title: 'Build',
    points: ['Split the work.', 'Review each change.', 'Keep it small.'],
  },
  {
    title: 'Test',
    points: ['Cover the main paths.', 'Try a keyboard.', 'Check dark mode.'],
  },
  {
    title: 'Release',
    points: ['Write the notes.', 'Tell the team.', 'Watch the numbers.'],
  },
  {
    title: 'Learn',
    points: [
      'Collect feedback.',
      'Fix what hurts most.',
      'Share what worked.',
      'Plan the next round.',
    ],
  },
]

export function StackedHeadings() {
  return (
    <ScrollPanel label="Project guide" className="h-96 w-md max-w-full">
      {CHAPTERS.map(({ title, points }, index) => (
        <Fragment key={title}>
          <Affix
            offset={index * HEADING_HEIGHT}
            className="flex h-10 items-center gap-space-sm bg-ds-elevation-surface-sunken px-space-md"
          >
            <span className="w-3 text-ds-body-sm text-ds-subtle">
              {index + 1}
            </span>
            <h3 className="text-ds-label-md font-semibold text-ds-default">
              {title}
            </h3>
          </Affix>
          <ul className="flex flex-col gap-space-md px-space-md py-space-md text-ds-body-md text-ds-subtle">
            {points.map(point => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Fragment>
      ))}
    </ScrollPanel>
  )
}
