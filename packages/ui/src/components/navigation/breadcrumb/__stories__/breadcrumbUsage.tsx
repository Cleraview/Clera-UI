import { Breadcrumb } from '@/components/navigation/breadcrumb'

export function FileBrowserScene() {
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-space-sm">
      <Breadcrumb
        items={[
          { label: 'Drive', href: '#' },
          { label: 'Marketing', href: '#' },
          { label: 'Campaigns', href: '#' },
          { label: 'Spring launch' },
        ]}
      />
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Spring launch
      </span>
      <ul className="flex flex-col divide-y divide-ds-default rounded-md border border-ds-default text-ds-body-md text-ds-default">
        <li className="px-space-md py-space-sm">Brief.pdf</li>
        <li className="px-space-md py-space-sm">Hero banner.png</li>
        <li className="px-space-md py-space-sm">Email copy.docx</li>
      </ul>
    </div>
  )
}

export function SettingsScene() {
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-space-sm">
      <Breadcrumb
        size="sm"
        items={[
          { label: 'Acme', href: '#' },
          { label: 'Settings', href: '#' },
          { label: 'Members' },
        ]}
      />
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Members
      </span>
    </div>
  )
}

export function CurrentPageLastPreview() {
  return (
    <Breadcrumb
      items={[
        { label: 'Projects', href: '#' },
        { label: 'Website refresh', href: '#' },
        { label: 'Tasks' },
      ]}
    />
  )
}

export function AllLinksPreview() {
  return (
    <Breadcrumb
      items={[
        { label: 'Tasks', href: '#' },
        { label: 'Website refresh', href: '#' },
        { label: 'Projects', href: '#' },
      ]}
    />
  )
}

export function CollapsedTrailPreview() {
  return (
    <Breadcrumb
      maxItems={4}
      items={[
        { label: 'Drive', href: '#' },
        { label: 'Marketing', href: '#' },
        { label: '2026', href: '#' },
        { label: 'Q2', href: '#' },
        { label: 'Campaigns', href: '#' },
        { label: 'Spring launch' },
      ]}
    />
  )
}

export function WrappingTrailPreview() {
  return (
    <div className="max-w-64">
      <Breadcrumb
        items={[
          { label: 'Drive', href: '#' },
          { label: 'Marketing', href: '#' },
          { label: '2026', href: '#' },
          { label: 'Q2', href: '#' },
          { label: 'Campaigns', href: '#' },
          { label: 'Spring launch' },
        ]}
      />
    </div>
  )
}
