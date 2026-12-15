import { Alert } from '@/components/alert'
import { Button } from '@/components/button'
import { MockPage } from '@/components/_core/__stories__/mockSurfaces'

export function BillingNoticeScene() {
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-space-md">
      <span className="text-heading-sm font-semibold text-ds-default">
        Billing
      </span>
      <Alert
        variant="warning"
        title="Your card expires next week"
        description="Update your payment method to keep your team on the Pro plan."
        action={
          <Button size="sm" variant="outlineWarning">
            Update card
          </Button>
        }
      />
      <div className="flex flex-col gap-space-xs rounded-md border border-ds-default p-space-md">
        <span className="text-label-md font-semibold text-ds-default">
          Pro plan
        </span>
        <span className="text-body-md text-ds-subtle">
          $12 per member each month
        </span>
      </div>
    </div>
  )
}

export function BannerScene() {
  return (
    <MockPage className="min-h-56">
      <div className="absolute inset-x-0 top-0">
        <Alert
          banner
          variant="info"
          description="Scheduled maintenance on Sunday from 02:00 to 03:00 UTC."
        />
      </div>
    </MockPage>
  )
}

export function MatchingVariantPreview() {
  return (
    <Alert
      variant="destructive"
      title="Payment failed"
      description="Your bank declined the charge."
    />
  )
}

export function WrongVariantPreview() {
  return (
    <Alert
      variant="success"
      title="Payment failed"
      description="Your bank declined the charge."
    />
  )
}

export function SingleAlertPreview() {
  return (
    <Alert
      variant="destructive"
      title="3 fields need your attention"
      description="Check the email, phone and postcode fields."
    />
  )
}

export function StackedAlertsPreview() {
  return (
    <div className="flex w-full flex-col gap-space-xs">
      <Alert variant="destructive" description="Email is not valid." />
      <Alert variant="destructive" description="Phone is required." />
      <Alert variant="destructive" description="Postcode is not valid." />
    </div>
  )
}

export function ShortAlertPreview() {
  return (
    <Alert
      variant="info"
      title="New export format"
      description="Reports now download as CSV and XLSX."
    />
  )
}

export function WordyAlertPreview() {
  return (
    <Alert
      variant="info"
      description="Please be aware that starting from this release we have changed the way reports are exported, which means that from now on you will be able to download them in more than one file format, including CSV and XLSX, depending on your needs."
    />
  )
}
