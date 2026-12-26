import type { TreeNavSection } from '..'

export const sections: TreeNavSection[] = [
  {
    id: 'start',
    items: [
      { id: 'overview', label: 'Overview', href: '/overview/' },
      { id: 'changelog', label: 'Changelog', disabled: true },
    ],
  },
  {
    id: 'foundations',
    label: 'Foundations',
    collapsible: true,
    items: [
      {
        id: 'color',
        label: 'Color',
        href: '/foundations/color/',
        children: [
          {
            id: 'palette',
            label: 'Palette',
            href: '/foundations/color/palette/',
          },
        ],
      },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    collapsible: true,
    items: [
      {
        id: 'form',
        label: 'Form',
        children: [
          {
            id: 'switch',
            label: 'Switch',
            href: '/components/form/switch/',
            badge: 'New',
          },
        ],
      },
    ],
  },
  {
    id: 'charts',
    label: 'Charts',
    href: '/charts/',
    collapsible: true,
    items: [{ id: 'bar', label: 'Bar', href: '/charts/bar/' }],
  },
]
