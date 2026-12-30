import { Button } from '@/components/button'
import { MockPanel } from '@/components/_core/__stories__/mockSurfaces'

export function FormFooterScene() {
  return (
    <MockPanel className="mx-auto flex max-w-md flex-col gap-space-md p-space-lg">
      <span className="text-ds-heading-sm font-semibold">Invite teammates</span>
      <div className="flex flex-col gap-space-xs">
        <span className="text-ds-label-md text-ds-default">Email</span>
        <span className="rounded-md border border-ds-default px-space-sm py-2 text-ds-body-md text-ds-subtlest">
          name@company.com
        </span>
      </div>
      <div className="flex justify-end gap-space-sm">
        <Button variant="ghost">Cancel</Button>
        <Button>Send invite</Button>
      </div>
    </MockPanel>
  )
}

export function ToolbarScene() {
  return (
    <div className="mx-auto flex max-w-lg items-center justify-between rounded-md border border-ds-default px-space-md py-space-sm">
      <span className="text-ds-label-md font-semibold text-ds-default">
        Q3 report
      </span>
      <div className="flex gap-space-xs">
        <Button size="sm" variant="ghost">
          Share
        </Button>
        <Button size="sm" variant="outlineSecondary">
          Export
        </Button>
        <Button size="sm">Publish</Button>
      </div>
    </div>
  )
}

export function OnePrimaryPreview() {
  return (
    <div className="flex gap-space-sm">
      <Button variant="ghost">Cancel</Button>
      <Button>Save changes</Button>
    </div>
  )
}

export function ManyPrimaryPreview() {
  return (
    <div className="flex gap-space-sm">
      <Button>Cancel</Button>
      <Button>Save draft</Button>
      <Button>Publish</Button>
    </div>
  )
}

export function VerbLabelPreview() {
  return <Button variant="destructive">Delete project</Button>
}

export function VagueLabelPreview() {
  return <Button variant="destructive">OK</Button>
}

export function LoadingPreview() {
  return <Button loading>Saving</Button>
}

export function DoubleSubmitPreview() {
  return (
    <div className="flex flex-col items-center gap-space-xs">
      <Button>Save</Button>
      <span className="text-ds-body-sm text-ds-subtle">
        Clicked 3 times, 3 requests sent
      </span>
    </div>
  )
}
