import {
  FiArchive,
  FiCopy,
  FiEdit2,
  FiLogOut,
  FiMoreHorizontal,
  FiSettings,
  FiShare2,
  FiTrash2,
  FiUser,
} from 'react-icons/fi'
import { Avatar } from '@/components/avatar'
import { MockMenu } from '@/components/_core/__stories__/mockSurfaces'
import { people } from '@/components/_core/__stories__/samplePeople'

export function RowActionsScene() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-end gap-space-xs">
      <div className="flex w-full items-center justify-between rounded-md border border-ds-default px-space-md py-space-sm text-ds-body-md text-ds-default">
        Website refresh
        <span className="rounded-sm bg-ds-neutral-subtle-hovered p-1">
          <FiMoreHorizontal aria-hidden />
        </span>
      </div>
      <MockMenu
        items={[
          { label: 'Edit', icon: <FiEdit2 /> },
          { label: 'Duplicate', icon: <FiCopy /> },
          { label: 'Share', icon: <FiShare2 /> },
          '-',
          { label: 'Delete', icon: <FiTrash2 />, danger: true },
        ]}
      />
    </div>
  )
}

export function AccountMenuScene() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-end gap-space-xs">
      <Avatar {...people.daniela} size="sm" />
      <MockMenu
        items={[
          { label: 'Profile', icon: <FiUser /> },
          { label: 'Settings', icon: <FiSettings /> },
          '-',
          { label: 'Sign out', icon: <FiLogOut /> },
        ]}
      />
    </div>
  )
}

export function DestructiveLastPreview() {
  return (
    <MockMenu
      items={[
        { label: 'Edit', icon: <FiEdit2 /> },
        { label: 'Archive', icon: <FiArchive /> },
        '-',
        { label: 'Delete', icon: <FiTrash2 />, danger: true },
      ]}
    />
  )
}

export function DestructiveMixedPreview() {
  return (
    <MockMenu
      items={[
        { label: 'Edit', icon: <FiEdit2 /> },
        { label: 'Delete', icon: <FiTrash2 />, danger: true },
        { label: 'Archive', icon: <FiArchive /> },
      ]}
    />
  )
}

export function ConsistentIconsPreview() {
  return (
    <MockMenu
      items={[
        { label: 'Edit', icon: <FiEdit2 /> },
        { label: 'Duplicate', icon: <FiCopy /> },
        { label: 'Share', icon: <FiShare2 /> },
      ]}
    />
  )
}

export function MixedIconsPreview() {
  return (
    <MockMenu
      items={[
        { label: 'Edit', icon: <FiEdit2 /> },
        { label: 'Make a copy of this project' },
        { label: 'Share', icon: <FiShare2 /> },
      ]}
    />
  )
}
