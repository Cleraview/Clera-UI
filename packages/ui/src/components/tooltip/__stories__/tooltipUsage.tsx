import { FiBold, FiItalic, FiLink, FiUnderline } from 'react-icons/fi'
import { MockPanel } from '@/components/_core/__stories__/mockSurfaces'

function Tip({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={`whitespace-nowrap rounded-md bg-ds-neutral-bold px-space-sm py-1 text-ds-body-sm text-ds-inverse ${className}`}
    >
      {children}
    </span>
  )
}

export function ToolbarScene() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-space-sm pt-space-2xl">
      <div className="relative flex gap-space-xs rounded-md border border-ds-default p-space-xs text-ds-default">
        {[FiBold, FiItalic, FiUnderline, FiLink].map((Icon, index) => (
          <span
            key={index}
            className={`rounded-sm p-space-xs ${index === 3 ? 'bg-ds-neutral-subtle-hovered' : ''}`}
          >
            <Icon aria-hidden />
          </span>
        ))}
        <Tip className="absolute -top-9 right-0">Add link ⌘K</Tip>
      </div>
    </div>
  )
}

export function IconLabelPreview() {
  return (
    <div className="flex flex-col-reverse items-center gap-space-xs">
      <span className="inline-flex rounded-sm border border-ds-default p-space-xs text-ds-default">
        <FiLink aria-hidden />
      </span>
      <Tip>Add link</Tip>
    </div>
  )
}

export function EssentialInfoPreview() {
  return (
    <div className="flex flex-col-reverse items-center gap-space-xs">
      <span className="text-ds-label-md text-ds-default underline decoration-dotted">
        Password
      </span>
      <Tip>At least 12 characters and a number</Tip>
    </div>
  )
}

export function ShortTipPreview() {
  return (
    <div className="flex flex-col-reverse items-center gap-space-xs">
      <span className="text-ds-body-md text-ds-default underline decoration-dotted">
        ETA
      </span>
      <Tip>Estimated arrival</Tip>
    </div>
  )
}

export function RichTipPreview() {
  return (
    <MockPanel className="max-w-56 text-ds-body-sm">
      A tooltip with a heading, a list of steps and a Learn more link that
      people can never reach with the mouse.
    </MockPanel>
  )
}
