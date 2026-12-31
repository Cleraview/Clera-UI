import {
  FiCopy,
  FiDownload,
  FiEdit2,
  FiMoreHorizontal,
  FiTrash2,
} from 'react-icons/fi'
import { MockMenu } from '@/components/_core/__stories__/mockSurfaces'

const files = ['Brief.pdf', 'Hero banner.png', 'Email copy.docx']

function FileRows({
  menuOn,
  showMore = true,
}: {
  menuOn?: number
  showMore?: boolean
}) {
  return (
    <ul className="relative flex w-full flex-col divide-y divide-ds-default rounded-md border border-ds-default text-ds-body-md text-ds-default">
      {files.map((file, index) => (
        <li
          key={file}
          className={`flex items-center justify-between px-space-md py-space-sm ${index === menuOn ? 'bg-ds-neutral-subtle-hovered' : ''}`}
        >
          {file}
          {showMore ? (
            <FiMoreHorizontal aria-hidden className="text-ds-subtle" />
          ) : null}
        </li>
      ))}
    </ul>
  )
}

const menu = [
  { label: 'Rename', icon: <FiEdit2 /> },
  { label: 'Duplicate', icon: <FiCopy /> },
  { label: 'Download', icon: <FiDownload /> },
  '-' as const,
  { label: 'Delete', icon: <FiTrash2 />, danger: true },
]

export function FileListScene() {
  return (
    <div className="relative mx-auto min-h-72 max-w-lg">
      <FileRows menuOn={1} />
      <MockMenu items={menu} className="absolute left-1/3 top-20" />
    </div>
  )
}

export function VisibleTriggerPreview() {
  return (
    <div className="relative min-h-48 w-full">
      <FileRows menuOn={0} />
      <MockMenu items={menu.slice(0, 3)} className="absolute right-0 top-10" />
    </div>
  )
}

export function HiddenOnlyPreview() {
  return (
    <div className="relative w-full">
      <FileRows showMore={false} />
      <span className="mt-space-sm block text-center text-ds-body-sm text-ds-subtle">
        Rename, download and delete only on right click
      </span>
    </div>
  )
}

export function GroupedMenuPreview() {
  return <MockMenu items={menu} />
}

export function LongMenuPreview() {
  return (
    <MockMenu
      items={[
        'Open',
        'Open in new tab',
        'Rename',
        'Duplicate',
        'Move',
        'Download',
        'Share',
        'Copy link',
        'Delete',
      ].map(label => ({
        label,
        danger: label === 'Delete',
      }))}
    />
  )
}
