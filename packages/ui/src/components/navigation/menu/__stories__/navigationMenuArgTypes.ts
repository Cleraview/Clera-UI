import type { ArgTypes } from '@storybook/nextjs-vite'

export const navigationMenuArgTypes: Partial<ArgTypes> = {
  items: {
    control: false,
    description:
      'The sections of the menu as data. A section with `href` and no `items` or `content` is a plain link. A section with `items` opens a panel of cards, and a section with `content` opens your own panel. Leave it out to compose the menu from the parts instead.',
    table: { type: { summary: 'NavigationMenuItemDef[]' } },
  },
  'aria-label': {
    control: 'text',
    description:
      'Names the navigation landmark. Give each navigation on the page a different name, like `Main` or `Footer`.',
    table: { type: { summary: 'string' } },
  },
  linkAs: {
    control: false,
    description:
      'The link component used for every link and card, like the `Link` of your router. It gets `href`, `className`, `onClick`, `aria-current` and children.',
    table: {
      type: { summary: "'a' | ComponentType<NavigationMenuLinkProps>" },
      defaultValue: { summary: "'a'" },
    },
  },
  activeHref: {
    control: 'text',
    description:
      'The current path. The matching link and card get `aria-current="page"`, and the section that holds it is highlighted.',
    table: { type: { summary: 'string' } },
  },
  isActive: {
    control: false,
    description:
      'Decides which sections are highlighted, for example by matching the start of the path. Overrides the match from `activeHref` for sections.',
    table: { type: { summary: '(item: NavigationMenuItemDef) => boolean' } },
  },
  renderItem: {
    control: false,
    description:
      'Draws every card in your own way. Return a `NavigationMenuCard` or an `li`. A section can pass its own `renderItem` to override this one.',
    table: {
      type: {
        summary: '(item: NavigationMenuCardDef, index: number) => ReactNode',
      },
    },
  },
  align: {
    control: { type: 'inline-radio' },
    options: ['start', 'center', 'end'],
    description: 'Where the panel sits under the menu.',
    table: {
      type: { summary: "'start' | 'center' | 'end'" },
      defaultValue: { summary: "'start'" },
    },
  },
  layout: {
    control: { type: 'inline-radio' },
    options: ['dropdown', 'mega'],
    description:
      '`dropdown` opens each panel under its trigger. `mega` opens full width panels with an inner container you align with `classNames.container`, and lays out sections that have `groups` as grouped links beside the preview cards.',
    table: {
      type: { summary: "'dropdown' | 'mega'" },
      defaultValue: { summary: "'dropdown'" },
    },
  },
  fullWidth: {
    control: 'boolean',
    description:
      'Opens the panels across the full width of the header. Turn it off to keep a mega panel the size of its content, under the menu, like in a docs header next to a sidebar.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: "true with layout='mega', otherwise false" },
    },
  },
  variant: {
    control: { type: 'inline-radio' },
    options: ['outlined', 'elevated'],
    description:
      'The look of the panel. `outlined` has a border and a soft shadow. `elevated` drops the border and sits on the raised surface with a shadow.',
    table: {
      type: { summary: "'outlined' | 'elevated'" },
      defaultValue: { summary: "'outlined'" },
    },
  },
  openDelay: {
    control: { type: 'number', min: 0, step: 50 },
    description:
      'How long the pointer rests on a trigger before its panel opens, in milliseconds.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '150' } },
  },
  skipDelay: {
    control: { type: 'number', min: 0, step: 50 },
    description:
      'How long after leaving the menu the next hover still opens a panel at once, in milliseconds.',
    table: { type: { summary: 'number' }, defaultValue: { summary: '300' } },
  },
  classNames: {
    control: 'object',
    description:
      'Classes for each part: `root`, `list`, `trigger`, `link`, `viewport`, `content`, `grid`, `card`, `preview`, `cardTitle`, `cardDescription` and `footer`. A section can pass its own `classNames` on top.',
    table: { type: { summary: 'NavigationMenuClassNames' } },
  },
  orientation: {
    control: false,
    description: 'Kept horizontal for a top navigation.',
    table: {
      type: { summary: "'horizontal'" },
      defaultValue: { summary: "'horizontal'" },
    },
  },
}
