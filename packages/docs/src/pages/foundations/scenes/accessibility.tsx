import React from 'react'
import {
  FiDownload,
  FiEdit2,
  FiMoreHorizontal,
  FiShare2,
  FiTrash2,
} from 'react-icons/fi'
import { MdError } from 'react-icons/md'
import { Button } from '@ui/components/button'
import { cn } from '@ui/utils/tailwind'
import { Anchor, DoTile, Marker, SceneCanvas, TokenPill } from './Annotate'
import { cssVar } from '@/utils/styles/cssVar'

const ring =
  'outline-2 outline-solid outline-offset-2 outline-(--border-color-ds-focused)'

const Field: React.FC<{
  label: string
  value: string
  focused?: boolean
  error?: string
  errorIcon?: boolean
  className?: string
  children?: React.ReactNode
}> = ({
  label,
  value,
  focused,
  error,
  errorIcon = true,
  className,
  children,
}) => (
  <div className={cn('flex flex-col gap-1.5', className)}>
    <span className="text-ds-label-sm text-ds-subtle">{label}</span>
    <span
      className={cn(
        'relative flex h-9 items-center rounded-md border bg-ds-input px-space-sm text-ds-body-md',
        error ? 'border-ds-destructive' : 'border-ds-input',
        focused && ring
      )}
    >
      {value}
      {children}
    </span>
    {error ? (
      <span className="flex items-center gap-1 text-ds-helper-error">
        {errorIcon ? (
          <MdError
            aria-hidden
            className="size-3.5 text-(--fill-ds-icon-destructive)"
          />
        ) : null}
        {error}
      </span>
    ) : null}
  </div>
)

export const FocusScene: React.FC = () => (
  <SceneCanvas height={300}>
    <div className="absolute top-[40px] left-[250px] flex w-[280px] flex-col gap-space-md rounded-lg border border-ds-default bg-ds-elevation-surface p-space-lg">
      <span className="text-ds-heading-sm">Invite a teammate</span>
      <Field label="Work email" value="sam@northwind.io" focused>
        <Marker
          side="right"
          length={56}
          gap={6}
          label="border-ds-focused"
          swatch={cssVar('border-color-ds-focused')}
        />
        <Marker side="left" length={40} gap={6} label="2px ring, 2px gap" />
      </Field>
      <div className="flex justify-end">
        <Button size="sm">Send invite</Button>
      </div>
    </div>
  </SceneCanvas>
)

const targets = [FiDownload, FiShare2, FiEdit2, FiTrash2]

export const TargetScene: React.FC = () => (
  <SceneCanvas height={260}>
    <div className="absolute top-[70px] left-[180px] flex w-[420px] items-center justify-between rounded-lg border border-ds-default bg-ds-elevation-surface px-space-md py-space-sm">
      <span className="flex flex-col">
        <span className="text-ds-label-md">INV-204</span>
        <span className="text-ds-body-sm text-ds-subtle">
          Due May 2 · $1,200
        </span>
      </span>
      <span className="flex items-center gap-2">
        {targets.map((Icon, index) => (
          <span
            key={index}
            className="relative inline-flex size-6 items-center justify-center rounded-md text-(--fill-ds-icon-subtle)"
          >
            <Icon aria-hidden className="size-4" />
            <span className="absolute inset-0 rounded-md border border-dashed border-(--fill-ds-icon-discovery) bg-(--fill-ds-icon-discovery)/10" />
            {index === 0 ? (
              <Marker
                side="bottom"
                length={56}
                gap={4}
                label="24 × 24 target"
              />
            ) : null}
            {index === 3 ? (
              <Marker side="top" length={36} gap={4} label="8px apart" />
            ) : null}
          </span>
        ))}
      </span>
    </div>
  </SceneCanvas>
)

const actions = [
  { icon: FiDownload, name: 'Download invoice' },
  { icon: FiShare2, name: 'Share invoice' },
  { icon: FiMoreHorizontal, name: 'More actions' },
]

export const NamesScene: React.FC = () => (
  <SceneCanvas height={260}>
    <div className="absolute top-[48px] left-[200px] flex flex-col gap-space-sm rounded-lg border border-ds-default bg-ds-elevation-surface p-space-sm">
      {actions.map(({ icon: Icon, name }) => (
        <Anchor key={name}>
          <span className="inline-flex size-9 items-center justify-center rounded-md bg-ds-neutral text-ds-default">
            <Icon aria-hidden className="size-4" />
          </span>
          <Marker
            side="right"
            length={56}
            gap={14}
            label={`aria-label="${name}"`}
          />
        </Anchor>
      ))}
    </div>
  </SceneCanvas>
)

const IconActions: React.FC<{ named: boolean }> = ({ named }) => (
  <div className="flex flex-col items-center gap-space-md">
    <span className="flex gap-space-xs rounded-lg border border-ds-default bg-ds-elevation-surface p-space-xs">
      {actions.map(({ icon: Icon, name }, index) => (
        <span
          key={name}
          className={cn(
            'inline-flex size-9 items-center justify-center rounded-md text-ds-default',
            index === 0 ? 'bg-ds-neutral' : ''
          )}
        >
          <Icon aria-hidden className="size-4" />
        </span>
      ))}
    </span>
    <TokenPill>
      {named ? 'aria-label="Download invoice"' : 'No name, read as "button"'}
    </TokenPill>
  </div>
)

export const IconNameDoScene: React.FC = () => (
  <DoTile>
    <IconActions named />
  </DoTile>
)

export const IconNameDontScene: React.FC = () => (
  <DoTile>
    <IconActions named={false} />
  </DoTile>
)

export const ErrorTextDoScene: React.FC = () => (
  <DoTile>
    <Field
      className="w-[260px]"
      label="Card number"
      value="4242 4242 4242"
      error="Enter all 16 digits"
    />
  </DoTile>
)

export const ErrorTextDontScene: React.FC = () => (
  <DoTile>
    <Field
      className="w-[260px]"
      label="Card number"
      value="4242 4242 4242"
      error=" "
      errorIcon={false}
    />
  </DoTile>
)

const PlanButtons: React.FC<{ visible: boolean }> = ({ visible }) => (
  <div className="flex gap-space-sm">
    <Button size="sm" variant="outlineLight">
      Monthly
    </Button>
    <Button
      size="sm"
      variant="outlineLight"
      className={visible ? ring : undefined}
    >
      Yearly
    </Button>
    <Button size="sm" variant="outlineLight">
      Custom
    </Button>
  </div>
)

export const FocusDoScene: React.FC = () => (
  <DoTile>
    <PlanButtons visible />
  </DoTile>
)

export const FocusDontScene: React.FC = () => (
  <DoTile>
    <PlanButtons visible={false} />
  </DoTile>
)

const Toolbar: React.FC<{ roomy: boolean }> = ({ roomy }) => (
  <span
    className={cn(
      'flex items-center rounded-lg border border-ds-default bg-ds-elevation-surface',
      roomy ? 'gap-2 p-space-xs' : 'gap-0 p-1'
    )}
  >
    {targets.map((Icon, index) => (
      <span
        key={index}
        className={cn(
          'inline-flex items-center justify-center rounded-md text-(--fill-ds-icon-subtle)',
          roomy ? 'size-8' : 'size-4'
        )}
      >
        <Icon aria-hidden className={roomy ? 'size-4' : 'size-3'} />
      </span>
    ))}
  </span>
)

export const TargetDoScene: React.FC = () => (
  <DoTile>
    <Toolbar roomy />
  </DoTile>
)

export const TargetDontScene: React.FC = () => (
  <DoTile>
    <Toolbar roomy={false} />
  </DoTile>
)
