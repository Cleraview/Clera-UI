import type { ReactNode } from 'react'
import { Button } from '@/components/button'
import { Callout } from '@/components/callout'
import { Input } from '@/components/form/input'

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-space-md">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        {title}
      </span>
      {children}
    </div>
  )
}

export function BillingScene() {
  return (
    <Panel title="Billing">
      <Callout
        fullWidth
        variant="warning"
        title="Your card expires next week"
        description="Update it to keep your team on the Pro plan."
        action={
          <Button size="sm" variant="outlineSecondary">
            Update card
          </Button>
        }
      />
      <div className="flex flex-col gap-space-xs rounded-md border border-ds-default p-space-md">
        <span className="text-ds-label-md font-semibold text-ds-default">
          Pro plan
        </span>
        <span className="text-ds-body-md text-ds-subtle">
          $12 per member each month
        </span>
      </div>
    </Panel>
  )
}

export function FormScene() {
  return (
    <Panel title="Invite people">
      <Callout
        fullWidth
        variant="destructive"
        title="2 fields need your attention"
        description="Check the email and the team name."
      />
      <Input label="Email" defaultValue="maya@acme" />
      <Input label="Team name" defaultValue="" />
    </Panel>
  )
}

export function MatchingVariantPreview() {
  return (
    <Callout
      variant="destructive"
      title="Payment failed"
      description="Your bank declined the charge."
    />
  )
}

export function WrongVariantPreview() {
  return (
    <Callout
      variant="success"
      title="Payment failed"
      description="Your bank declined the charge."
    />
  )
}

export function SingleCalloutPreview() {
  return (
    <Callout
      variant="destructive"
      title="3 fields need your attention"
      description="Check the email, phone and postcode fields."
    />
  )
}

export function StackedCalloutsPreview() {
  return (
    <div className="flex w-full flex-col gap-space-xs">
      <Callout fullWidth variant="destructive" title="Email is not valid" />
      <Callout fullWidth variant="destructive" title="Phone is required" />
      <Callout fullWidth variant="destructive" title="Postcode is not valid" />
    </div>
  )
}
