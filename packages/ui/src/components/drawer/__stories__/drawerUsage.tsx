import { FiX } from 'react-icons/fi'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import {
  MockPage,
  MockScrim,
} from '@/components/_core/__stories__/mockSurfaces'

function FilterPanel() {
  return (
    <div className="flex h-full w-64 flex-col gap-space-md border-l border-ds-default bg-ds-elevation-surface p-space-md text-ds-default shadow-ds-elevation-overlay">
      <div className="flex items-center justify-between">
        <span className="text-ds-heading-sm font-semibold">Filters</span>
        <FiX aria-hidden className="text-ds-subtle" />
      </div>
      <div className="flex flex-col gap-space-xs">
        <span className="text-ds-label-md">Status</span>
        <div className="flex flex-wrap gap-space-xs">
          <Badge variant="info" size="sm">
            In review
          </Badge>
          <Badge variant="outlineLight" size="sm">
            Done
          </Badge>
          <Badge variant="outlineLight" size="sm">
            Blocked
          </Badge>
        </div>
      </div>
      <div className="flex flex-col gap-space-xs">
        <span className="text-ds-label-md">Owner</span>
        <span className="rounded-md border border-ds-default px-space-sm py-2 text-ds-body-md">
          Anyone
        </span>
      </div>
      <div className="mt-auto flex gap-space-sm">
        <Button size="sm" variant="ghost">
          Reset
        </Button>
        <Button size="sm" fullWidth>
          Show 12 tasks
        </Button>
      </div>
    </div>
  )
}

export function FilterDrawerScene() {
  return (
    <MockPage className="min-h-96">
      <MockScrim align="end">
        <FilterPanel />
      </MockScrim>
    </MockPage>
  )
}

export function SupportingTaskPreview() {
  return (
    <MockPage className="min-h-56 w-full">
      <MockScrim align="end">
        <div className="flex h-full w-36 flex-col gap-space-xs border-l border-ds-default bg-ds-elevation-surface p-space-sm text-ds-body-sm text-ds-default">
          <span className="font-semibold">Task details</span>
          <span className="text-ds-subtle">Owner, due date and comments</span>
        </div>
      </MockScrim>
    </MockPage>
  )
}

export function MainFlowPreview() {
  return (
    <MockPage className="min-h-56 w-full">
      <MockScrim align="end">
        <div className="flex h-full w-36 flex-col gap-space-xs border-l border-ds-default bg-ds-elevation-surface p-space-sm text-ds-body-sm text-ds-default">
          <span className="font-semibold">Checkout, step 2 of 5</span>
          <span className="text-ds-subtle">
            Shipping, payment, review and confirm
          </span>
        </div>
      </MockScrim>
    </MockPage>
  )
}
