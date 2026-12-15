import {
  FiFileText,
  FiFolder,
  FiPlus,
  FiSettings,
  FiUser,
} from 'react-icons/fi'
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/command'
import {
  MockPage,
  MockScrim,
} from '@/components/_core/__stories__/mockSurfaces'

function Palette({ grouped = true }: { grouped?: boolean }) {
  const actions = [
    { icon: <FiPlus />, label: 'New project' },
    { icon: <FiUser />, label: 'Invite member' },
  ]
  const pages = [
    { icon: <FiFolder />, label: 'Projects' },
    { icon: <FiFileText />, label: 'Reports' },
    { icon: <FiSettings />, label: 'Settings' },
  ]
  const item = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
    <CommandItem key={label} value={label}>
      {icon}
      {label}
    </CommandItem>
  )
  return (
    <Command className="w-full max-w-md rounded-lg border border-ds-default shadow-ds-elevation-overlay">
      <CommandInput placeholder="Search or jump to" />
      <CommandList>
        {grouped ? (
          <>
            <CommandGroup heading="Actions">{actions.map(item)}</CommandGroup>
            <CommandGroup heading="Go to">{pages.map(item)}</CommandGroup>
          </>
        ) : (
          [
            ...pages,
            ...actions,
            ...pages.map(p => ({ ...p, label: `${p.label} archive` })),
          ].map(item)
        )}
      </CommandList>
    </Command>
  )
}

export function CommandPaletteScene() {
  return (
    <MockPage className="min-h-96">
      <MockScrim align="top">
        <Palette />
      </MockScrim>
    </MockPage>
  )
}

export function GroupedPalettePreview() {
  return <Palette />
}

export function FlatPalettePreview() {
  return <Palette grouped={false} />
}
