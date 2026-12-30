import { FiCheck, FiFileText } from 'react-icons/fi'
import { Progress, ProgressBorder, ProgressCircle } from '@/components/progress'
import { Button } from '@/components/button'

export function ImportScene() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Importing contacts
      </span>
      <Progress value={64} label="contacts.csv" showValue />
      <span className="text-ds-body-sm text-ds-subtle">
        640 of 1,000 rows. You can leave this page.
      </span>
    </div>
  )
}

export function LabeledBarPreview() {
  return (
    <Progress
      className="w-full"
      value={40}
      label="Uploading report.pdf"
      showValue
    />
  )
}

export function BareBarPreview() {
  return <Progress className="w-full" value={40} aria-label="Progress" />
}

export function IndeterminatePreview() {
  return <Progress className="w-full" value={null} label="Preparing export" />
}

export function FakeValuePreview() {
  return (
    <Progress
      className="w-full"
      value={99}
      label="Preparing export"
      showValue
    />
  )
}

export function FileRowsScene() {
  return (
    <ul className="mx-auto flex max-w-md flex-col divide-y divide-ds-default rounded-md border border-ds-default">
      {[
        { name: 'Brief.pdf', value: 100 },
        { name: 'Hero banner.png', value: 45 },
        { name: 'Email copy.docx', value: null },
      ].map(file => (
        <li
          key={file.name}
          className="flex items-center gap-space-sm px-space-md py-space-sm text-ds-body-md text-ds-default"
        >
          <FiFileText aria-hidden className="text-ds-subtle" />
          <span className="flex-1">{file.name}</span>
          <ProgressCircle
            size="sm"
            value={file.value}
            label={file.name}
            variant={file.value === 100 ? 'success' : 'primary'}
          >
            {file.value === 100 ? <FiCheck aria-hidden /> : undefined}
          </ProgressCircle>
        </li>
      ))}
    </ul>
  )
}

export function CircleInRowPreview() {
  return (
    <div className="flex w-full items-center gap-space-sm rounded-md border border-ds-default px-space-md py-space-sm text-ds-body-md text-ds-default">
      <span className="flex-1">Hero banner.png</span>
      <ProgressCircle size="sm" value={45} label="Hero banner.png" />
    </div>
  )
}

export function BigCirclePreview() {
  return (
    <div className="flex w-full items-center gap-space-sm rounded-md border border-ds-default px-space-md py-space-sm text-ds-body-md text-ds-default">
      <span className="flex-1">Hero banner.png</span>
      <ProgressCircle size="lg" value={45} label="Hero banner.png" showValue />
    </div>
  )
}

export function SyncButtonScene() {
  return (
    <div className="mx-auto flex max-w-md items-center justify-between rounded-md border border-ds-default p-space-md">
      <div className="flex flex-col">
        <span className="text-ds-label-md font-semibold text-ds-default">
          Calendar
        </span>
        <span className="text-ds-body-sm text-ds-subtle">
          Syncing 3 of 5 accounts
        </span>
      </div>
      <ProgressBorder value={60} className="rounded-md">
        <Button size="sm" variant="outlineSecondary">
          Syncing
        </Button>
      </ProgressBorder>
    </div>
  )
}

export function BorderOnItemPreview() {
  return (
    <ProgressBorder value={70} className="rounded-md">
      <div className="flex h-20 w-40 items-center justify-center rounded-md border border-ds-default text-ds-body-sm text-ds-default">
        Exporting deck
      </div>
    </ProgressBorder>
  )
}

export function BorderOnPagePreview() {
  return (
    <ProgressBorder value={70} className="rounded-md">
      <div className="flex h-32 w-64 flex-col gap-space-xs rounded-md border border-ds-default p-space-sm text-ds-body-sm text-ds-default">
        <span>Whole settings page</span>
        <span className="text-ds-subtle">
          Profile, billing, members and more
        </span>
      </div>
    </ProgressBorder>
  )
}
