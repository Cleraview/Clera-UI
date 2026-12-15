import { Toast } from '@/components/toast'
import { Button } from '@/components/button'
import { MockPage } from '@/components/_core/__stories__/mockSurfaces'

export function ArchivedScene() {
  return (
    <MockPage>
      <div className="absolute bottom-space-md right-space-md w-80">
        <Toast
          title="Project archived"
          description="Website refresh moved to the archive."
          action={
            <Button size="sm" variant="outlineSecondary">
              Undo
            </Button>
          }
          actionPlacement="right"
        />
      </div>
    </MockPage>
  )
}

export function UndoPreview() {
  return (
    <div className="w-80">
      <Toast
        title="Message deleted"
        action={
          <Button size="sm" variant="outlineSecondary">
            Undo
          </Button>
        }
        actionPlacement="right"
      />
    </div>
  )
}

export function ConfirmFirstPreview() {
  return (
    <div className="w-80">
      <Toast
        variant="destructive"
        title="Account deleted"
        description="All your data was removed."
      />
    </div>
  )
}

export function BriefPreview() {
  return (
    <div className="w-80">
      <Toast variant="success" title="Invite sent" />
    </div>
  )
}

export function CriticalPreview() {
  return (
    <div className="w-80">
      <Toast
        variant="warning"
        title="Copy your recovery codes now"
        description="You will not see them again: 8F2K-91LD, 2PQX-77AB"
      />
    </div>
  )
}
