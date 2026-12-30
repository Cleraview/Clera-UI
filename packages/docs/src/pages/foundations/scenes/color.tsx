import React from 'react'
import {
  FiDownload,
  FiFileText,
  FiLink,
  FiMail,
  FiShare2,
} from 'react-icons/fi'
import {
  MdCheckCircle,
  MdError,
  MdInfo,
  MdNewReleases,
  MdWarning,
} from 'react-icons/md'
import { Button } from '@ui/components/button'
import { cn } from '@ui/utils/tailwind'
import { Marker, SceneCanvas } from './Annotate'
import { cssVar } from '@/utils/styles/cssVar'

const Anchor: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className }) => (
  <span className={cn('relative inline-flex', className)}>{children}</span>
)

export const ColorRolesScene: React.FC = () => (
  <SceneCanvas height={340}>
    <div className="absolute top-[40px] left-[230px] flex w-[320px] flex-col gap-space-md rounded-lg border border-ds-default bg-ds-elevation-surface p-space-lg">
      <div className="flex flex-col gap-3">
        <Anchor className="self-start">
          <span className="text-ds-heading-sm">Billing email</span>
          <Marker
            side="left"
            length={40}
            gap={12}
            label="text-ds-default"
            swatch={cssVar('text-color-ds-default')}
          />
        </Anchor>
        <Anchor className="self-start">
          <span className="text-ds-body-md text-ds-subtle">
            Invoices and receipts go here.
          </span>
          <Marker
            side="left"
            length={40}
            gap={12}
            label="text-ds-subtle"
            swatch={cssVar('text-color-ds-subtle')}
          />
        </Anchor>
      </div>
      <div className="relative flex h-10 items-center gap-space-sm rounded-md border border-ds-input bg-ds-input px-space-sm">
        <FiMail aria-hidden className="size-4 text-(--fill-ds-icon-subtle)" />
        <span className="text-ds-body-md">billing@northwind.io</span>
        <Marker
          side="left"
          length={40}
          gap={10}
          label="border-ds-input"
          swatch={cssVar('border-color-ds-input')}
        />
      </div>
      <div className="flex items-center justify-between">
        <Anchor>
          <span className="text-ds-body-md text-ds-link underline underline-offset-2">
            Add another email
          </span>
          <Marker
            side="bottom"
            x="30%"
            length={44}
            gap={4}
            label="text-ds-link"
            swatch={cssVar('text-color-ds-link')}
          />
        </Anchor>
        <Anchor>
          <Button size="sm">Save</Button>
          <Marker
            side="right"
            length={40}
            gap={10}
            label="bg-ds-primary-bold"
            swatch={cssVar('background-color-ds-primary-bold')}
          />
        </Anchor>
      </div>
    </div>
  </SceneCanvas>
)

const Point: React.FC<{
  x: number
  y: number
  length: number
  label: string
  token: string
}> = ({ x, y, length, label, token }) => (
  <span className="absolute size-0" style={{ left: x, top: y }}>
    <Marker
      side="right"
      x="0px"
      y="0px"
      length={length}
      gap={0}
      label={label}
      swatch={cssVar(token)}
    />
  </span>
)

export const ColorSurfacesScene: React.FC = () => (
  <SceneCanvas height={400}>
    <div className="absolute top-[24px] left-[24px] h-[320px] w-[400px] rounded-lg border border-ds-default bg-ds-elevation-surface p-space-lg">
      <span className="text-ds-heading-sm">Reports</span>
      <p className="m-0 mt-1 text-ds-body-md text-ds-subtle">
        Shared with Finance
      </p>
    </div>
    <div className="absolute top-[196px] left-[48px] flex w-[200px] flex-col gap-1 rounded-lg bg-ds-elevation-surface-raised p-space-md shadow-ds-elevation-raised">
      <span className="text-ds-label-sm text-ds-subtle">Monthly revenue</span>
      <span className="text-ds-heading-md">$48,200</span>
      <span className="text-ds-label-sm text-ds-success">Up 12% from May</span>
    </div>
    <div className="absolute top-[40px] left-[236px] flex w-[196px] flex-col rounded-lg border border-ds-default bg-ds-elevation-surface py-1 shadow-ds-elevation-overlay">
      {[
        { label: 'Export as CSV', icon: FiDownload },
        { label: 'Export as PDF', icon: FiFileText },
        { label: 'Copy link', icon: FiLink },
        { label: 'Share', icon: FiShare2 },
      ].map(({ label, icon: Icon }, index) => (
        <span
          key={label}
          className={cn(
            'flex h-9 items-center gap-space-sm px-space-md text-ds-body-md',
            index === 0 && 'bg-ds-neutral-subtle-hovered'
          )}
        >
          <Icon aria-hidden className="size-4 text-(--fill-ds-icon-subtle)" />
          {label}
        </span>
      ))}
    </div>
    <Point
      x={420}
      y={120}
      length={42}
      label="shadow-ds-elevation-overlay"
      token="background-color-ds-elevation-surface"
    />
    <Point
      x={236}
      y={250}
      length={226}
      label="bg-ds-elevation-surface-raised"
      token="background-color-ds-elevation-surface-raised"
    />
    <Point
      x={330}
      y={316}
      length={132}
      label="bg-ds-elevation-surface"
      token="background-color-ds-elevation-surface"
    />
    <Point
      x={436}
      y={372}
      length={26}
      label="bg-ds-elevation-surface-sunken"
      token="background-color-ds-elevation-surface-sunken"
    />
  </SceneCanvas>
)

const statuses = [
  {
    role: 'info',
    icon: MdInfo,
    title: 'Usage resets on June 1',
    body: '82% of API calls are used.',
  },
  {
    role: 'success',
    icon: MdCheckCircle,
    title: 'Payment received',
    body: 'Invoice INV-204 is paid.',
  },
  {
    role: 'warning',
    icon: MdWarning,
    title: 'Card expires in 5 days',
    body: 'Update it to keep your plan.',
  },
  {
    role: 'destructive',
    icon: MdError,
    title: 'Payment failed',
    body: 'The card ending 4242 declined.',
  },
  {
    role: 'discovery',
    icon: MdNewReleases,
    title: 'New: scheduled reports',
    body: 'Send dashboards every Monday.',
  },
]

export const ColorStatusScene: React.FC = () => (
  <SceneCanvas height={400}>
    <div className="absolute top-[28px] left-[262px] flex w-[290px] flex-col gap-space-sm">
      {statuses.map(({ role, icon: Icon, title, body }) => (
        <div
          key={role}
          className={cn(
            'relative flex gap-space-sm rounded-lg p-space-sm pr-space-md',
            `bg-ds-${role}`
          )}
        >
          <span className="relative inline-flex size-5 shrink-0">
            <Icon
              aria-hidden
              className="size-5"
              style={{ color: cssVar(`fill-ds-icon-${role}`) }}
            />
            <Marker
              side="left"
              length={20}
              gap={20}
              label={`fill-ds-icon-${role}`}
              swatch={cssVar(`fill-ds-icon-${role}`)}
            />
          </span>
          <span className="flex flex-col">
            <span className="text-ds-label-md">{title}</span>
            <span className="text-ds-body-sm text-ds-subtle">{body}</span>
          </span>
          <Marker
            side="right"
            length={20}
            gap={0}
            label={`bg-ds-${role}`}
            swatch={cssVar(`background-color-ds-${role}`)}
          />
        </div>
      ))}
    </div>
  </SceneCanvas>
)

const accents = [
  { hue: 'blue', label: 'Support' },
  { hue: 'green', label: 'Finance' },
  { hue: 'violet', label: 'Design' },
  { hue: 'orange', label: 'Sales' },
  { hue: 'magenta', label: 'Marketing' },
  { hue: 'teal', label: 'Data' },
]

const members = [
  { name: 'Ben Okafor', email: 'ben@northwind.io', teams: [2] },
  { name: 'Ana Ortiz', email: 'ana@northwind.io', teams: [0, 1] },
  { name: 'Chen Wu', email: 'chen@northwind.io', teams: [3, 4] },
  { name: 'Dana Lee', email: 'dana@northwind.io', teams: [5] },
]

const AccentTag: React.FC<{
  hue: string
  label: string
  children?: React.ReactNode
}> = ({ hue, label, children }) => (
  <span
    className="relative inline-flex h-6 items-center rounded-sm px-2 text-ds-label-sm"
    style={{
      background: cssVar(`background-color-ds-accent-${hue}-subtler`),
      color: cssVar(`text-color-ds-accent-${hue}-bolder`),
    }}
  >
    {label}
    {children}
  </span>
)

export const ColorAccentsScene: React.FC = () => (
  <SceneCanvas height={340}>
    <div className="absolute top-[96px] left-[40px] flex w-[400px] flex-col rounded-lg border border-ds-default bg-ds-elevation-surface">
      {members.map(({ name, email, teams }, row) => (
        <div
          key={name}
          className={cn(
            'flex h-[52px] items-center px-space-md',
            row < members.length - 1 && 'border-b border-ds-default'
          )}
        >
          <span className="flex w-[200px] flex-col">
            <span className="text-ds-label-md">{name}</span>
            <span className="text-ds-body-sm text-ds-subtle">{email}</span>
          </span>
          <span className="flex gap-space-xs">
            {teams.map(team => (
              <AccentTag key={team} {...accents[team]}>
                {row === 0 ? (
                  <>
                    <Marker
                      side="top"
                      length={66}
                      gap={0}
                      label="bg-ds-accent-violet-subtler"
                      swatch={cssVar(
                        'background-color-ds-accent-violet-subtler'
                      )}
                    />
                    <Marker
                      side="right"
                      length={130}
                      gap={4}
                      label="text-ds-accent-violet-bolder"
                      swatch={cssVar('text-color-ds-accent-violet-bolder')}
                    />
                  </>
                ) : null}
              </AccentTag>
            ))}
          </span>
        </div>
      ))}
    </div>
  </SceneCanvas>
)

const Tile: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <SceneCanvas width={380} height={220} className="rounded-none">
    <div
      className={cn(
        'absolute inset-x-[28px] top-1/2 -translate-y-1/2',
        className
      )}
    >
      {children}
    </div>
  </SceneCanvas>
)

const invoices = [
  {
    id: 'INV-204',
    amount: '$1,200',
    status: 'success',
    label: 'Paid',
    icon: MdCheckCircle,
  },
  {
    id: 'INV-205',
    amount: '$640',
    status: 'warning',
    label: 'Due soon',
    icon: MdWarning,
  },
  {
    id: 'INV-206',
    amount: '$2,050',
    status: 'destructive',
    label: 'Overdue',
    icon: MdError,
  },
]

const InvoiceList: React.FC<{ withText: boolean }> = ({ withText }) => (
  <div className="flex flex-col rounded-lg border border-ds-default bg-ds-elevation-surface">
    {invoices.map(({ id, amount, status, label, icon: Icon }, index) => (
      <div
        key={id}
        className={cn(
          'flex h-11 items-center gap-space-sm px-space-md',
          index < invoices.length - 1 && 'border-b border-ds-default'
        )}
      >
        <span className="w-20 text-ds-label-md">{id}</span>
        <span className="flex-1 text-ds-body-md text-ds-subtle">{amount}</span>
        {withText ? (
          <span
            className={cn(
              'inline-flex h-6 items-center gap-1 rounded-sm px-1.5 text-ds-label-sm',
              `bg-ds-${status}`,
              `text-ds-${status}`
            )}
          >
            <Icon
              aria-hidden
              className="size-4"
              style={{ color: cssVar(`fill-ds-icon-${status}`) }}
            />
            {label}
          </span>
        ) : (
          <span
            className="size-2.5 rounded-full"
            style={{ background: cssVar(`fill-ds-icon-${status}`) }}
          />
        )}
      </div>
    ))}
  </div>
)

export const ColorAloneDoScene: React.FC = () => (
  <Tile>
    <InvoiceList withText />
  </Tile>
)

export const ColorAloneDontScene: React.FC = () => (
  <Tile>
    <InvoiceList withText={false} />
  </Tile>
)

const Promo: React.FC<{ role: 'discovery' | 'success' }> = ({ role }) => (
  <div
    className={cn('flex gap-space-sm rounded-lg p-space-md', `bg-ds-${role}`)}
  >
    {role === 'discovery' ? (
      <MdNewReleases
        aria-hidden
        className="size-5 shrink-0 text-(--fill-ds-icon-discovery)"
      />
    ) : (
      <MdCheckCircle
        aria-hidden
        className="size-5 shrink-0 text-(--fill-ds-icon-success)"
      />
    )}
    <div className="flex flex-col gap-1">
      <span className="text-ds-label-md">Try scheduled reports</span>
      <span className="text-ds-body-sm text-ds-subtle">
        Send a dashboard to your team every Monday.
      </span>
      <span className="text-ds-body-sm text-ds-link underline underline-offset-2">
        Start free trial
      </span>
    </div>
  </div>
)

export const StatusMeaningDoScene: React.FC = () => (
  <Tile>
    <Promo role="discovery" />
  </Tile>
)

export const StatusMeaningDontScene: React.FC = () => (
  <Tile>
    <Promo role="success" />
  </Tile>
)

const InviteDialog: React.FC<{ bold: boolean }> = ({ bold }) => (
  <div className="flex flex-col gap-space-md rounded-lg border border-ds-default bg-ds-elevation-surface p-space-md shadow-ds-elevation-overlay">
    <div className="flex flex-col gap-1">
      <span className="text-ds-heading-sm">Invite to Finance</span>
      <span className="text-ds-body-sm text-ds-subtle">
        New members can view every report in this workspace.
      </span>
    </div>
    <div className="flex justify-end gap-space-xs">
      {bold ? (
        <>
          <Button size="sm" variant="info">
            Copy link
          </Button>
          <Button size="sm" variant="success">
            Preview
          </Button>
          <Button size="sm">Send invite</Button>
        </>
      ) : (
        <>
          <Button size="sm" variant="outlineLight">
            Copy link
          </Button>
          <Button size="sm" variant="outlineLight">
            Preview
          </Button>
          <Button size="sm">Send invite</Button>
        </>
      )}
    </div>
  </div>
)

export const OneBoldDoScene: React.FC = () => (
  <Tile>
    <InviteDialog bold={false} />
  </Tile>
)

export const OneBoldDontScene: React.FC = () => (
  <Tile>
    <InviteDialog bold />
  </Tile>
)

const UsageNotice: React.FC<{ mixed: boolean }> = ({ mixed }) => (
  <div className="flex gap-space-sm rounded-lg bg-ds-warning p-space-md">
    <MdWarning
      aria-hidden
      className="size-5 shrink-0 text-(--fill-ds-icon-warning)"
    />
    <div className="flex flex-col gap-1">
      <span
        className={cn(
          'text-ds-label-md',
          mixed ? 'text-ds-discovery' : 'text-ds-default'
        )}
      >
        You are close to your seat limit
      </span>
      <span
        className={cn(
          'text-ds-body-sm',
          mixed ? 'text-ds-info' : 'text-ds-subtle'
        )}
      >
        18 of 20 seats are taken on the Team plan.
      </span>
    </div>
  </div>
)

export const TonePairDoScene: React.FC = () => (
  <Tile>
    <UsageNotice mixed={false} />
  </Tile>
)

export const TonePairDontScene: React.FC = () => (
  <Tile>
    <UsageNotice mixed />
  </Tile>
)
