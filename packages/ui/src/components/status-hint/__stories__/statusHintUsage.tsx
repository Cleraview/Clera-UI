import type { ReactNode } from 'react'
import { StatusHint } from '@/components/status-hint'

function MockRow({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-space-sm px-space-md py-space-sm">
      <span className="text-ds-body-md text-ds-default">{name}</span>
      {children}
    </div>
  )
}

export function PageFreshnessScene() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-space-sm">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Onboarding checklist
      </span>
      <StatusHint
        variant="warning"
        label="Out of date"
        description="Updated 65 days ago"
        title="This page may be out of date"
      >
        Check the history before you rely on it.
      </StatusHint>
      <span className="text-ds-body-md text-ds-subtle">
        Everything a new teammate needs in the first week.
      </span>
    </div>
  )
}

export function IntegrationsScene() {
  return (
    <div className="mx-auto flex max-w-xl flex-col divide-y divide-(--border-color-ds-default) rounded-md border border-ds-default">
      <MockRow name="Calendar">
        <StatusHint
          appearance="plain"
          size="sm"
          variant="success"
          label="Synced"
          description="Just now"
        />
      </MockRow>
      <MockRow name="Billing">
        <StatusHint
          appearance="plain"
          size="sm"
          variant="destructive"
          label="Sync failed"
          title="We could not reach your billing account"
          align="end"
        >
          Sign in again to reconnect it.
        </StatusHint>
      </MockRow>
      <MockRow name="Email">
        <StatusHint
          appearance="plain"
          size="sm"
          variant="neutral"
          label="Paused"
          description="By Maya"
        />
      </MockRow>
    </div>
  )
}

export function ClearLabelPreview() {
  return (
    <StatusHint variant="destructive" label="2 errors" title="Fix to publish">
      Add a title and choose a cover image.
    </StatusHint>
  )
}

export function VagueLabelPreview() {
  return (
    <StatusHint variant="destructive" label="Status" title="Fix to publish">
      Add a title and choose a cover image.
    </StatusHint>
  )
}

export function ShortHintPreview() {
  return (
    <StatusHint variant="info" label="Beta" description="What is this?">
      This feature is still changing.
    </StatusHint>
  )
}

export function WordyHintPreview() {
  return (
    <StatusHint
      variant="info"
      label="This feature is still in beta"
      description="It may change without notice while we collect feedback from the first teams"
    >
      This feature is still changing.
    </StatusHint>
  )
}
