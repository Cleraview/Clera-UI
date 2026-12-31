import { FiCalendar } from 'react-icons/fi'
import { Button } from '@/components/button'
import { Avatar } from '@/components/avatar'
import { MockPanel } from '@/components/_core/__stories__/mockSurfaces'
import { people } from '@/components/_core/__stories__/samplePeople'

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-space-xs">
      <span className="text-ds-label-sm text-ds-default">{label}</span>
      <span className="rounded-md border border-ds-default px-space-sm py-1.5 text-ds-body-md text-ds-default">
        {value}
      </span>
    </div>
  )
}

export function DueDateScene() {
  return (
    <div className="relative mx-auto flex max-w-md flex-col gap-space-sm pb-48">
      <div className="flex items-center justify-between rounded-md border border-ds-default px-space-md py-space-sm text-ds-body-md text-ds-default">
        Update onboarding copy
        <Button size="xs" variant="outlineSecondary" icon={<FiCalendar />}>
          Due date
        </Button>
      </div>
      <MockPanel className="absolute right-0 top-14 flex w-60 flex-col gap-space-sm">
        <Field label="Due date" value="Fri, 12 June" />
        <Field label="Remind me" value="1 day before" />
        <div className="flex justify-end gap-space-xs">
          <Button size="xs" variant="ghost">
            Clear
          </Button>
          <Button size="xs">Save</Button>
        </div>
      </MockPanel>
    </div>
  )
}

export function ProfileCardScene() {
  return (
    <div className="relative mx-auto max-w-md pb-32">
      <span className="text-ds-body-md text-ds-default">
        Reviewed by{' '}
        <span className="font-semibold text-ds-link">Daniela Moore</span>
      </span>
      <MockPanel className="absolute left-16 top-8 flex w-64 items-center gap-space-sm">
        <Avatar {...people.daniela} />
        <div className="flex flex-col">
          <span className="text-ds-label-md font-semibold">Daniela Moore</span>
          <span className="text-ds-body-sm text-ds-subtle">
            Product designer, Berlin
          </span>
        </div>
      </MockPanel>
    </div>
  )
}

export function SmallFormPreview() {
  return (
    <MockPanel className="flex w-56 flex-col gap-space-sm">
      <Field label="Rename" value="Q3 report" />
      <div className="flex justify-end">
        <Button size="xs">Save</Button>
      </div>
    </MockPanel>
  )
}

export function BigFormPreview() {
  return (
    <MockPanel className="flex w-56 flex-col gap-space-xs">
      <Field label="Name" value="Q3 report" />
      <Field label="Owner" value="Daniela Moore" />
      <Field label="Team" value="Design" />
      <Field label="Due date" value="Fri, 12 June" />
      <Field label="Tags" value="Finance, Q3" />
    </MockPanel>
  )
}
