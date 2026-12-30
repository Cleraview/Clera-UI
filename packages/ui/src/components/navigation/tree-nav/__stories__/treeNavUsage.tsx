import { Badge } from '@/components/badge'
import { TreeNav, type TreeNavSection } from '@/components/navigation/tree-nav'

const newBadge = (
  <Badge size="sm" variant="outlinePrimary">
    New
  </Badge>
)

export const docsSections: TreeNavSection[] = [
  {
    id: 'start',
    items: [
      { id: 'overview', label: 'Overview', href: '#overview' },
      { id: 'getting-started', label: 'Getting started', href: '#start' },
      { id: 'changelog', label: 'Changelog', href: '#changelog' },
    ],
  },
  {
    id: 'foundations',
    label: 'Foundations',
    collapsible: true,
    items: [
      { id: 'accessibility', label: 'Accessibility', href: '#a11y' },
      {
        id: 'color',
        label: 'Color',
        href: '#color',
        children: [
          { id: 'palette', label: 'Color palette', href: '#palette' },
          { id: 'swatches', label: 'Color swatches', href: '#swatches' },
        ],
      },
      {
        id: 'spacing',
        label: 'Spacing',
        href: '#spacing',
        children: [
          { id: 'scale', label: 'Spacing scale', href: '#spacing-scale' },
          { id: 'layout', label: 'Layout', href: '#layout' },
        ],
      },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    collapsible: true,
    items: [
      { id: 'banner', label: 'Banner', href: '#banner' },
      { id: 'button', label: 'Button', href: '#button' },
      {
        id: 'form',
        label: 'Form',
        children: [
          { id: 'checkbox', label: 'Checkbox', href: '#checkbox' },
          { id: 'switch', label: 'Switch', href: '#switch' },
          { id: 'tag-input', label: 'Tag input', disabled: true },
        ],
      },
      {
        id: 'navigation',
        label: 'Navigation',
        children: [
          { id: 'breadcrumb', label: 'Breadcrumb', href: '#breadcrumb' },
          { id: 'menu', label: 'Menu', href: '#menu', badge: newBadge },
          {
            id: 'tree-nav',
            label: 'Tree nav',
            href: '#tree-nav',
            badge: newBadge,
          },
        ],
      },
    ],
  },
  {
    id: 'charts',
    label: 'Charts',
    href: '#charts',
    collapsible: true,
    items: [
      { id: 'bar', label: 'Bar', href: '#bar' },
      { id: 'line', label: 'Line', href: '#line' },
    ],
  },
]

const preventNavigation = (event: React.MouseEvent) => event.preventDefault()

export function DocsSiteScene() {
  return (
    <div className="flex h-96 overflow-hidden rounded-md border border-ds-default bg-ds-elevation-surface">
      <div className="w-60 shrink-0 overflow-y-auto border-r border-ds-default p-space-sm">
        <TreeNav
          aria-label="Documentation"
          sections={docsSections}
          currentHref="#switch"
          renderLink={(_item, props) => (
            <a {...props} onClick={preventNavigation} />
          )}
        />
      </div>
      <div className="flex flex-1 flex-col gap-space-sm p-space-xl">
        <span className="text-ds-heading-lg font-semibold text-ds-default">
          Switch
        </span>
        <p className="text-ds-body-md text-ds-subtle">
          Turns a single setting on or off.
        </p>
      </div>
    </div>
  )
}

const settingsSections: TreeNavSection[] = [
  {
    id: 'settings',
    items: [
      { id: 'profile', label: 'Profile', href: '#profile' },
      {
        id: 'workspace',
        label: 'Workspace',
        children: [
          { id: 'general', label: 'General', href: '#general' },
          { id: 'members', label: 'Members', href: '#members' },
          { id: 'billing', label: 'Billing', href: '#billing' },
        ],
      },
      { id: 'security', label: 'Security', href: '#security' },
    ],
  },
]

export function SettingsScene() {
  return (
    <div className="flex h-72 overflow-hidden rounded-md border border-ds-default bg-ds-elevation-surface">
      <div className="w-52 shrink-0 border-r border-ds-default p-space-sm">
        <TreeNav
          aria-label="Settings"
          sections={settingsSections}
          currentHref="#members"
          renderLink={(_item, props) => (
            <a {...props} onClick={preventNavigation} />
          )}
        />
      </div>
      <div className="flex-1 p-space-xl text-ds-heading-md font-semibold text-ds-default">
        Members
      </div>
    </div>
  )
}

export function ShallowTreePreview() {
  return (
    <div className="w-56">
      <TreeNav
        aria-label="Example"
        sections={docsSections.slice(1, 2)}
        currentHref="#palette"
      />
    </div>
  )
}

export function DeepTreePreview() {
  return (
    <div className="w-56">
      <TreeNav
        aria-label="Example"
        currentHref="#d"
        sections={[
          {
            id: 'deep',
            items: [
              {
                id: 'a',
                label: 'Level one',
                children: [
                  {
                    id: 'b',
                    label: 'Level two',
                    children: [
                      {
                        id: 'c',
                        label: 'Level three',
                        children: [
                          { id: 'd', label: 'Level four', href: '#d' },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ]}
      />
    </div>
  )
}
