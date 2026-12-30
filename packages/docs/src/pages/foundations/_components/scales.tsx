import React from 'react'
import { FiBell } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { TokenTable, type TokenRow } from './TokenTable'

const Box: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className,
  style,
}) => (
  <span
    className={cn('block size-10 bg-ds-neutral', className)}
    style={style}
  />
)

const radii: [string, string, string, React.ReactNode][] = [
  [
    'none',
    '0px',
    'rounded-none',
    'Edges that meet another surface, like a full width banner or table',
  ],
  [
    'xs',
    '2px',
    'rounded-xs',
    'Tiny marks inside a control, like the remove button in a tag',
  ],
  ['sm', '4px', 'rounded-sm', 'Inputs, tags, checkboxes and menu items'],
  ['md', '6px', 'rounded-md', 'Buttons, tooltips, toasts and alerts'],
  ['lg', '8px', 'rounded-lg', 'Cards, menus and section messages'],
  [
    'xl',
    '12px',
    'rounded-xl',
    'Dialogs, popovers, command menus and large panels',
  ],
  ['2xl', '16px', 'rounded-2xl', 'Large cards and marketing tiles'],
  [
    'full',
    '9999px',
    'rounded-full',
    'Avatars, badges, pills, switches and round icon buttons',
  ],
]

export const RADIUS_ROWS: TokenRow[] = radii.map(([step, value, , use]) => ({
  token: `rounded-ds-${step}`,
  value,
  use,
  preview: (
    <Box
      className="border-ds-bold border-t-2 border-l-2 bg-ds-neutral-subtle"
      style={{ borderRadius: `var(--radius-ds-${step})` }}
    />
  ),
}))

export const RadiusTable: React.FC = () => <TokenTable rows={RADIUS_ROWS} />

export const BORDER_WIDTH_ROWS: TokenRow[] = [
  {
    token: 'border-ds-thin',
    value: '1px',
    use: 'Cards, inputs, tables, dividers and every border at rest',
    preview: (
      <span className="block h-10 w-16 rounded-md border-ds-thin border-ds-bold" />
    ),
  },
  {
    token: 'border-ds-thick',
    value: '2px',
    use: 'Selected cards, the active tab underline and drop targets',
    preview: (
      <span className="block h-10 w-16 rounded-md border-ds-thick border-ds-selected" />
    ),
  },
]

export const BorderWidthTable: React.FC = () => (
  <TokenTable rows={BORDER_WIDTH_ROWS} />
)

export const SHADOW_ROWS: TokenRow[] = [
  {
    token: 'shadow-ds-elevation-raised',
    value: '0 1px 1px, 0 0 1px',
    use: 'Cards that can be picked up, dragged or opened',
    preview: (
      <Box className="rounded-lg bg-ds-elevation-surface-raised shadow-ds-elevation-raised" />
    ),
  },
  {
    token: 'shadow-ds-elevation-overlay',
    value: '0 8px 12px, 0 0 1px',
    use: 'Menus, popovers, dialogs and toasts that float over the page',
    preview: (
      <Box className="rounded-lg border border-ds-default bg-ds-elevation-surface shadow-ds-elevation-overlay" />
    ),
  },
  {
    token: 'shadow-ds-elevation-overflow',
    value: '0 0 8px, 0 0 1px',
    use: 'The edge of a region that scrolls under something, like a sticky header',
    preview: (
      <Box className="rounded-lg bg-ds-elevation-surface shadow-ds-elevation-overflow" />
    ),
  },
]

export const ShadowTable: React.FC = () => <TokenTable rows={SHADOW_ROWS} />

export const SURFACE_ROWS: TokenRow[] = [
  {
    token: 'bg-ds-elevation-surface-sunken',
    value: 'Level -1',
    use: 'Wells, page backgrounds behind panels and code blocks',
    preview: (
      <Box className="rounded-lg border border-ds-default bg-ds-elevation-surface-sunken" />
    ),
  },
  {
    token: 'bg-ds-elevation-surface',
    value: 'Level 0',
    use: 'The page and the panels that sit flat on it',
    preview: (
      <Box className="rounded-lg border border-ds-default bg-ds-elevation-surface" />
    ),
  },
  {
    token: 'bg-ds-elevation-surface-raised',
    value: 'Level 1',
    use: 'Cards that lift off the page. Pair with the raised shadow',
    preview: (
      <Box className="rounded-lg bg-ds-elevation-surface-raised shadow-ds-elevation-raised" />
    ),
  },
  {
    token: 'bg-ds-elevation-surface',
    value: 'Level 2',
    use: 'Menus, popovers, dialogs and toasts. Add a border and the overlay shadow',
    preview: (
      <Box className="rounded-lg border border-ds-default bg-ds-elevation-surface shadow-ds-elevation-overlay" />
    ),
  },
  {
    token: 'bg-ds-elevation-surface-overlay',
    value: 'Blanket',
    use: 'The translucent layer behind a dialog or drawer. Pair with backdrop-blur-ds-overlay',
    preview: (
      <Box className="rounded-lg border border-ds-default bg-ds-elevation-surface-overlay backdrop-blur-ds-overlay" />
    ),
  },
]

export const SurfaceTable: React.FC = () => <TokenTable rows={SURFACE_ROWS} />

const spaces: [string, number, string][] = [
  ['xs', 4, 'Between an icon and its label, or between tight tags'],
  ['sm', 12, 'Inside small controls and between related fields'],
  ['md', 20, 'Inside cards and between groups in a form'],
  ['lg', 28, 'Inside dialogs and around page sections on small screens'],
  ['xl', 36, 'Between sections of a page'],
  ['2xl', 44, 'Around page headers and empty states'],
  ['3xl', 52, 'Between large page regions'],
  ['4xl', 60, 'Marketing sections and hero areas'],
]

export const SPACING_ROWS: TokenRow[] = spaces.map(([step, px, use]) => ({
  token: `space-${step}`,
  value: `${px}px`,
  use,
  preview: (
    <span
      className="block h-4 rounded-xs bg-ds-discovery-bold"
      style={{ width: px }}
    />
  ),
}))

export const SpacingTable: React.FC = () => (
  <TokenTable rows={SPACING_ROWS} tokenLabel="Step" />
)

const icons: [string, string, string, string][] = [
  ['size-3', '12px', 'text-ds-label-xs', 'Extra small controls and dense tags'],
  [
    'size-3.5',
    '14px',
    'text-ds-label-sm',
    'Small buttons, badges and helper text',
  ],
  [
    'size-4',
    '16px',
    'text-ds-label-md',
    'The default. Buttons, inputs, menus and body text',
  ],
  ['size-4.5', '18px', 'text-ds-label-lg', 'Large buttons and inputs'],
  [
    'size-5',
    '20px',
    'text-ds-label-xl',
    'Extra large controls and message icons',
  ],
  ['size-6', '24px', 'text-ds-heading-md', 'Empty states and page headers'],
]

export const ICON_ROWS: TokenRow[] = icons.map(([cls, px, text, use]) => ({
  token: cls,
  value: `${px} with ${text}`,
  use,
  preview: (
    <span className={cn('inline-flex items-center gap-1.5', text)}>
      <FiBell aria-hidden className={cn('shrink-0', cls)} />
      Alerts
    </span>
  ),
}))

export const IconSizeTable: React.FC = () => (
  <TokenTable rows={ICON_ROWS} tokenLabel="Class" />
)

const fontSizes: [string, number, string][] = [
  ['text-2xs', 10, 'Extra small labels'],
  ['text-xs', 12, 'Small labels, helper text and captions'],
  ['text-sm', 14, 'The base. Body text and labels in components'],
  ['text-base', 16, 'Large body text and medium headings'],
  ['text-lg', 18, 'Large labels and small page headings'],
  ['text-xl', 20, 'Section headings'],
  ['text-2xl', 24, 'Page headings'],
  ['text-3xl', 30, 'Large page headings'],
  ['text-4xl', 36, 'Display text on wide screens'],
  ['text-5xl', 48, 'Hero display text'],
]

export const FONT_SIZE_ROWS: TokenRow[] = fontSizes.map(([cls, px, use]) => ({
  token: cls,
  value: `${px}px at base 14`,
  use,
  preview: (
    <span className={cn('block leading-none whitespace-nowrap', cls)}>Aa</span>
  ),
}))

export const FontSizeTable: React.FC = () => (
  <TokenTable rows={FONT_SIZE_ROWS} tokenLabel="Class" />
)

export interface TextStyle {
  token: string
  value: string
  use: string
  sample?: string
}

export const TEXT_STYLES: Record<string, TextStyle[]> = {
  display: [
    {
      token: 'text-ds-display-2xl',
      value: '48 to 72px, black',
      use: 'Landing page heroes',
    },
    {
      token: 'text-ds-display-xl',
      value: '36 to 60px, extra bold',
      use: 'Marketing headlines',
    },
    {
      token: 'text-ds-display-lg',
      value: '30 to 48px, bold',
      use: 'Feature sections',
    },
    {
      token: 'text-ds-display-md',
      value: '24 to 36px, bold',
      use: 'Large numbers and stats',
    },
  ],
  heading: [
    {
      token: 'text-ds-heading-2xl',
      value: '20 to 30px, bold',
      use: 'Page titles',
    },
    {
      token: 'text-ds-heading-xl',
      value: '18 to 24px, semibold',
      use: 'Large section titles',
    },
    {
      token: 'text-ds-heading-lg',
      value: '18 to 20px, semibold',
      use: 'Dialog and panel titles',
    },
    {
      token: 'text-ds-heading-md',
      value: '16px, semibold',
      use: 'Card titles',
    },
    {
      token: 'text-ds-heading-sm',
      value: '14px, semibold',
      use: 'Small headings inside components',
    },
  ],
  body: [
    {
      token: 'text-ds-body-xl',
      value: '18px, relaxed',
      use: 'Intros and lead paragraphs',
    },
    {
      token: 'text-ds-body-lg',
      value: '16px on 24px',
      use: 'Long reading, like articles and docs',
    },
    {
      token: 'text-ds-body-md',
      value: '14px on 20px',
      use: 'The default for content in components',
    },
    {
      token: 'text-ds-body-sm',
      value: '12px on 16px',
      use: 'Fine print and secondary details',
    },
  ],
  label: [
    {
      token: 'text-ds-label-xl',
      value: '18px on 28px',
      use: 'Extra large controls',
    },
    { token: 'text-ds-label-lg', value: '16px on 24px', use: 'Large controls' },
    {
      token: 'text-ds-label-md',
      value: '14px on 20px',
      use: 'Buttons, inputs, menus and tabs',
    },
    {
      token: 'text-ds-label-sm',
      value: '12px on 16px',
      use: 'Small controls, badges and table headers',
    },
    {
      token: 'text-ds-label-xs',
      value: '10px on 12px',
      use: 'Counters and tiny tags',
    },
  ],
  helper: [
    {
      token: 'text-ds-helper-text',
      value: '12px, subtle',
      use: 'Hints under a field',
      sample: 'Use the email on your invoices',
    },
    {
      token: 'text-ds-helper-error',
      value: '12px, medium, destructive',
      use: 'Errors under a field',
      sample: 'Enter a valid email address',
    },
  ],
  code: [
    {
      token: 'text-ds-code-lg',
      value: '16px mono',
      use: 'Code in large body text',
      sample: 'pnpm add @clera/ui',
    },
    {
      token: 'text-ds-code-md',
      value: '14px mono',
      use: 'Code in body text',
      sample: 'bg-ds-info',
    },
    {
      token: 'text-ds-code-sm',
      value: '12px mono',
      use: 'Code in small text and tables',
      sample: '--space-md',
    },
  ],
}

export const TextStyleTable: React.FC<{ group: keyof typeof TEXT_STYLES }> = ({
  group,
}) => (
  <TokenTable
    tokenLabel="Class"
    previewLabel="Sample"
    rows={TEXT_STYLES[group].map(style => ({
      token: style.token,
      value: style.value,
      use: style.use,
      preview: (
        <span className={cn('block max-w-56 truncate', style.token)}>
          {style.sample ?? 'Quarterly report'}
        </span>
      ),
    }))}
  />
)

export const LAYER_ROWS: TokenRow[] = [
  {
    token: 'Page content',
    value: 'auto',
    use: 'Everything in the normal flow of the page',
  },
  {
    token: 'Sticky content',
    value: 'z-10',
    use: 'Sticky headers, table headers and floating action bars',
  },
  {
    token: 'Page progress',
    value: 'z-50',
    use: 'The navigation progress bar at the top of the page',
  },
  {
    token: 'Dialog blanket',
    value: 'z-[9998]',
    use: 'The translucent, blurred layer behind a dialog or drawer',
  },
  {
    token: 'Dialogs and drawers',
    value: 'z-[9999]',
    use: 'Dialog, Alert Dialog and Drawer',
  },
  {
    token: 'Menus and tooltips',
    value: 'z-[10000]',
    use: 'Dropdown Menu, Popover, Tooltip and the Tag Input list, so they open above dialogs',
  },
  {
    token: 'Toasts',
    value: 'Sonner default',
    use: 'Toasts stay above everything, including dialogs',
  },
]

export const LayerTable: React.FC = () => (
  <TokenTable rows={LAYER_ROWS} tokenLabel="Layer" />
)
