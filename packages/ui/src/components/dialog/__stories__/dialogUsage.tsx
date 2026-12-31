import { FiX } from 'react-icons/fi'
import { Button } from '@/components/button'
import {
  MockPage,
  MockPanel,
  MockScrim,
} from '@/components/_core/__stories__/mockSurfaces'

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-space-xs">
      <span className="text-ds-label-md text-ds-default">{label}</span>
      <span className="rounded-md border border-ds-default px-space-sm py-2 text-ds-body-md text-ds-default">
        {value}
      </span>
    </div>
  )
}

function EditPanel({ title = true }: { title?: boolean }) {
  return (
    <MockPanel className="flex w-full max-w-sm flex-col gap-space-md p-space-lg">
      {title ? (
        <div className="flex items-center justify-between">
          <span className="text-ds-heading-sm font-semibold">Edit profile</span>
          <FiX aria-hidden className="text-ds-subtle" />
        </div>
      ) : null}
      <Field label="Name" value="Daniela Moore" />
      <Field label="Role" value="Product designer" />
      <div className="flex justify-end gap-space-sm">
        <Button size="sm" variant="ghost">
          Cancel
        </Button>
        <Button size="sm">Save</Button>
      </div>
    </MockPanel>
  )
}

export function EditProfileScene() {
  return (
    <MockPage className="min-h-96">
      <MockScrim>
        <EditPanel />
      </MockScrim>
    </MockPage>
  )
}

export function TitledDialogPreview() {
  return <EditPanel />
}

export function UntitledDialogPreview() {
  return <EditPanel title={false} />
}

export function SingleDialogPreview() {
  return (
    <MockPanel className="flex w-full max-w-xs flex-col gap-space-sm">
      <span className="text-ds-label-md font-semibold">Add payment method</span>
      <span className="text-ds-body-sm text-ds-subtle">
        Card details and billing address in one form.
      </span>
      <div className="flex justify-end">
        <Button size="sm">Add card</Button>
      </div>
    </MockPanel>
  )
}

export function StackedDialogsPreview() {
  return (
    <div className="relative h-44 w-full max-w-xs">
      <MockPanel className="absolute inset-x-0 top-0 h-36">
        <span className="text-ds-label-md font-semibold">Billing</span>
      </MockPanel>
      <MockPanel className="absolute inset-x-4 top-8 h-32">
        <span className="text-ds-label-md font-semibold">
          Add payment method
        </span>
      </MockPanel>
      <MockPanel className="absolute inset-x-8 top-16">
        <span className="text-ds-label-md font-semibold">Confirm address</span>
      </MockPanel>
    </div>
  )
}
