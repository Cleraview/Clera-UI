import { Button } from '@/components/button'
import {
  MockPage,
  MockPanel,
  MockScrim,
} from '@/components/_core/__stories__/mockSurfaces'

function ConfirmPanel({
  title,
  message,
  ok,
  okVariant = 'destructive',
  cancel = 'Cancel',
}: {
  title: string
  message: string
  ok: string
  okVariant?: 'destructive' | 'primary'
  cancel?: string
}) {
  return (
    <MockPanel className="flex w-full max-w-sm flex-col gap-space-sm p-space-lg">
      <span className="text-ds-heading-sm font-semibold">{title}</span>
      <span className="text-ds-body-md text-ds-subtle">{message}</span>
      <div className="mt-space-sm flex justify-end gap-space-sm">
        <Button size="sm" variant="ghost">
          {cancel}
        </Button>
        <Button size="sm" variant={okVariant}>
          {ok}
        </Button>
      </div>
    </MockPanel>
  )
}

export function DeleteProjectScene() {
  return (
    <MockPage>
      <MockScrim>
        <ConfirmPanel
          title="Delete Website refresh?"
          message="The project, its 24 tasks and all files are deleted for everyone. This can not be undone."
          ok="Delete project"
        />
      </MockScrim>
    </MockPage>
  )
}

export function SpecificActionPreview() {
  return (
    <ConfirmPanel
      title="Remove Daniela from the team?"
      message="Daniela loses access to every project in this team."
      ok="Remove member"
    />
  )
}

export function VagueActionPreview() {
  return (
    <ConfirmPanel
      title="Are you sure?"
      message="Do you want to continue?"
      ok="Yes"
      cancel="No"
    />
  )
}

export function DestructiveOnlyPreview() {
  return (
    <ConfirmPanel
      title="Discard draft?"
      message="Your changes to this post are lost."
      ok="Discard"
    />
  )
}

export function RoutineConfirmPreview() {
  return (
    <ConfirmPanel
      title="Save changes?"
      message="Your profile is updated."
      ok="Save"
      okVariant="primary"
    />
  )
}
