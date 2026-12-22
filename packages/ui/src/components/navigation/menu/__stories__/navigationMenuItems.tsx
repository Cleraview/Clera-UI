import type { NavigationMenuItemDef } from '@/components/navigation/menu'

export const items: NavigationMenuItemDef[] = [
  { label: 'Foundations', href: '/foundations/' },
  {
    label: 'Components',
    badge: 'New',
    items: [
      {
        title: 'Button',
        description: 'Trigger an action.',
        href: '/components/button/',
        preview: <div data-testid="button-preview" />,
      },
      {
        title: 'Switch',
        description: 'Turn a setting on or off.',
        href: '/components/switch/',
      },
    ],
    footer: { label: 'Browse all components', href: '/components/' },
  },
  {
    label: 'Showcases',
    content: <p>Custom showcase panel</p>,
    drawerContent: <a href="/showcases/">All showcases</a>,
  },
]

export const megaItems: NavigationMenuItemDef[] = [
  {
    label: 'Components',
    groupsTitle: 'All components',
    itemsTitle: 'Featured',
    groups: [
      {
        title: 'Form',
        items: [
          { title: 'Input', href: '/components/input/' },
          { title: 'Select', href: '/components/select/' },
        ],
      },
      {
        title: 'Overlays',
        items: [{ title: 'Dialog', href: '/components/dialog/' }],
      },
    ],
    items: [
      {
        title: 'Button',
        description: 'Trigger an action.',
        href: '/components/button/',
        preview: <div data-testid="mega-preview" />,
      },
    ],
    footer: { label: 'View all components', href: '/components/' },
  },
  {
    label: 'Showcases',
    title: 'Showcases',
    description: 'Full pages built with Clera.',
    items: [{ title: 'Dashboard', href: '/showcases/dashboard/' }],
    footer: { label: 'View all showcases', href: '/showcases/' },
  },
]
