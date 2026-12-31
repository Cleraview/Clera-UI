import type React from 'react'
import { FiBarChart2, FiBox, FiCpu, FiLayout } from 'react-icons/fi'
import { Badge } from '@/components/badge'
import type { NavigationMenuItemDef } from '@/components/navigation/menu'

const Bars: React.FC = () => (
  <span className="absolute inset-0 flex items-end justify-center gap-1.5 p-space-md">
    {[40, 70, 55, 85, 60].map((height, index) => (
      <span
        key={index}
        className="w-4 rounded-t-sm bg-ds-primary-bold"
        style={{ height: `${height}%`, opacity: 0.45 + index * 0.1 }}
      />
    ))}
  </span>
)

const Pill: React.FC<{ label: string; tone: string }> = ({ label, tone }) => (
  <span
    className={`rounded-full px-space-sm py-1 text-ds-label-sm text-ds-inverse ${tone}`}
  >
    {label}
  </span>
)

const Lines: React.FC = () => (
  <span className="absolute inset-0 flex flex-col justify-center gap-2 p-space-md">
    {[90, 70, 80, 45].map((width, index) => (
      <span
        key={index}
        className="h-2 rounded-full bg-ds-neutral-subtle-pressed"
        style={{ width: `${width}%` }}
      />
    ))}
  </span>
)

const Centered: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="absolute inset-0 flex items-center justify-center gap-space-xs">
    {children}
  </span>
)

export const storyItems: NavigationMenuItemDef[] = [
  { label: 'Foundations', href: '#foundations' },
  {
    label: 'Components',
    icon: <FiBox aria-hidden />,
    items: [
      {
        title: 'Button',
        description: 'Actions in every size, variant and state.',
        href: '#button',
        preview: (
          <Centered>
            <Pill label="Save" tone="bg-ds-primary-bold" />
            <Pill label="Cancel" tone="bg-ds-neutral-bold" />
          </Centered>
        ),
      },
      {
        title: 'Switch',
        description: 'Instant on and off settings.',
        href: '#switch',
        preview: (
          <Centered>
            <span className="flex h-6 w-11 items-center justify-end rounded-full bg-ds-primary-bold p-0.5">
              <span className="size-5 rounded-full bg-ds-elevation-surface" />
            </span>
          </Centered>
        ),
      },
      {
        title: 'Toast',
        description: 'Short messages that confirm an action.',
        href: '#toast',
        preview: (
          <Centered>
            <span className="rounded-md border border-ds-default bg-ds-elevation-surface px-space-sm py-space-xs text-ds-label-sm text-ds-default shadow-sm">
              Changes saved
            </span>
          </Centered>
        ),
      },
    ],
    footer: { label: 'Browse all components', href: '#components' },
  },
  {
    label: 'Charts',
    icon: <FiBarChart2 aria-hidden />,
    columns: 2,
    items: [
      {
        title: 'Bar',
        description: 'Compare values across categories.',
        href: '#bar',
        preview: <Bars />,
      },
      {
        title: 'Line',
        description: 'Show trends over time.',
        href: '#line',
        preview: <Lines />,
      },
    ],
    footer: { label: 'Browse all charts', href: '#charts' },
  },
  {
    label: 'Clera AI',
    icon: <FiCpu aria-hidden />,
    badge: 'New',
    columns: 1,
    items: [
      {
        title: 'Chat',
        description: 'Message threads for assistants.',
        href: '#chat',
        preview: <Lines />,
      },
    ],
  },
  {
    label: 'Showcases',
    icon: <FiLayout aria-hidden />,
    content: (
      <div className="flex w-80 flex-col gap-space-xs p-space-xs">
        <p className="text-ds-label-md text-ds-default">Showcases</p>
        <p className="text-ds-body-sm text-ds-subtle">
          Full pages built from Clera components. Any content fits here when a
          section passes its own panel.
        </p>
      </div>
    ),
    drawerContent: (
      <a
        href="#showcases"
        className="block rounded-md px-space-sm py-space-xs text-ds-heading-xl text-ds-default hover:bg-ds-neutral-subtle-hovered"
      >
        Showcases
      </a>
    ),
  },
]

const groupLinks = (names: string[]) =>
  names.map(name => ({
    title: name,
    href: `#${name.toLowerCase().replace(/\s+/g, '-')}`,
  }))

export const megaStoryItems: NavigationMenuItemDef[] = [
  storyItems[0],
  {
    ...storyItems[1],
    groupsTitle: 'Components',
    itemsTitle: 'Featured',
    groups: [
      { title: 'Form', items: groupLinks(['Input', 'Select', 'Checkbox']) },
      { title: 'Overlays', items: groupLinks(['Dialog', 'Drawer', 'Popover']) },
      { title: 'Feedback', items: groupLinks(['Banner', 'Toast', 'Progress']) },
      {
        title: 'Navigation',
        items: groupLinks(['Breadcrumb', 'Pagination', 'Tabs']),
      },
    ],
    footer: { label: 'View all components', href: '#components' },
  },
  {
    ...storyItems[2],
    groupsTitle: 'Charts',
    itemsTitle: 'Featured',
    groups: [
      { title: 'Comparison', items: groupLinks(['Bar', 'Radar']) },
      { title: 'Trends', items: groupLinks(['Line', 'Combo']) },
    ],
    footer: { label: 'View all charts', href: '#charts' },
  },
  {
    ...storyItems[3],
    title: 'Showcases',
    description: 'Full pages built with Clera components, ready to copy.',
  },
]

const soon = (
  <Badge size="sm" variant="outlineLight">
    Coming soon
  </Badge>
)

export const soonStoryItems: NavigationMenuItemDef[] = [
  megaStoryItems[0],
  {
    label: 'Clera AI',
    value: 'ai',
    groupsTitle: 'Clera AI',
    itemsTitle: 'Featured',
    groups: [
      {
        title: 'Conversation',
        items: [
          { title: 'Chat', href: '#chat' },
          { title: 'Suggestions', badge: soon },
        ],
      },
      {
        title: 'Output',
        items: [
          { title: 'Reasoning', badge: soon },
          { title: 'Sources', badge: soon },
        ],
      },
    ],
    items: [
      {
        title: 'Chat',
        description: 'Message threads for assistants.',
        href: '#chat',
      },
      {
        title: 'Streaming response',
        description: 'Answers that render as they arrive.',
        badge: soon,
      },
    ],
    footer: { label: 'View all AI components', badge: soon },
  },
]
