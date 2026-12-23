import type { NavigationMenuItemDef } from '@clera/ui'
import {
  AssistantPreview,
  BarPreview,
  ButtonPreview,
  ChatPreview,
  DashboardPreview,
  DonutPreview,
  LinePreview,
  PromptPreview,
  SettingsPreview,
  StreamPreview,
  SwitchPreview,
  ToastPreview,
} from '~/components/layout/menu/previews'

const AI_WASH =
  'bg-[radial-gradient(45%_80%_at_0%_0%,color-mix(in_oklab,var(--chart-ds-categorical-2)_16%,transparent),transparent),radial-gradient(40%_90%_at_100%_0%,color-mix(in_oklab,var(--chart-ds-categorical-5)_14%,transparent),transparent),radial-gradient(45%_80%_at_70%_100%,color-mix(in_oklab,var(--chart-ds-categorical-6)_14%,transparent),transparent),radial-gradient(35%_70%_at_20%_100%,color-mix(in_oklab,var(--chart-ds-categorical-1)_10%,transparent),transparent)]'

const link = (prefix: string, title: string) => ({
  title,
  href: `/${prefix}/${title.toLowerCase().replace(/\s+/g, '-')}/`,
})

const group = (prefix: string, title: string, names: string[]) => ({
  title,
  items: names.map(name => link(prefix, name)),
})

export const MENU: NavigationMenuItemDef[] = [
  { label: 'Foundations', href: '/foundations/colors/' },
  {
    label: 'Components',
    value: 'components',
    groupsTitle: 'Components',
    itemsTitle: 'Featured',
    groups: [
      group('components', 'Form', ['Input', 'Select', 'Checkbox', 'Switch']),
      group('components', 'Overlays', [
        'Dialog',
        'Drawer',
        'Popover',
        'Tooltip',
      ]),
      group('components', 'Feedback', [
        'Alert',
        'Toast',
        'Progress',
        'Skeleton',
      ]),
      {
        title: 'Navigation',
        items: [
          link('components/navigation', 'Breadcrumb'),
          link('components/navigation', 'Pagination'),
          { title: 'Navigation Menu', href: '/components/navigation/menu/' },
          link('components', 'Command'),
        ],
      },
    ],
    footer: { label: 'View all components', href: '/components/' },
    items: [
      {
        title: 'Button',
        description: 'Actions in every size, variant and state.',
        href: '/components/button/',
        preview: <ButtonPreview />,
      },
      {
        title: 'Switch',
        description: 'Instant on and off settings.',
        href: '/components/switch/',
        preview: <SwitchPreview />,
      },
      {
        title: 'Toast',
        description: 'Short messages that confirm an action.',
        href: '/components/toast/',
        preview: <ToastPreview />,
      },
    ],
  },
  {
    label: 'Charts',
    value: 'charts',
    groupsTitle: 'Charts',
    itemsTitle: 'Featured',
    groups: [
      group('charts', 'Comparison', ['Bar', 'Polar Bar', 'Radar']),
      group('charts', 'Trends', ['Line', 'Multi X Line', 'Line Panels']),
      group('charts', 'Composition', ['Pie', 'Combo']),
      group('charts', 'Distribution', ['Scatter', 'Line Matrix']),
    ],
    footer: { label: 'View all charts', href: '/charts/' },
    items: [
      {
        title: 'Bar',
        description: 'Compare values across categories.',
        href: '/charts/bar/',
        preview: <BarPreview />,
      },
      {
        title: 'Line',
        description: 'Show trends over time.',
        href: '/charts/line/',
        preview: <LinePreview />,
      },
      {
        title: 'Pie',
        description: 'Show parts of a whole.',
        href: '/charts/pie/',
        preview: <DonutPreview />,
      },
    ],
  },
  {
    label: 'Clera AI',
    value: 'ai',
    classNames: { content: AI_WASH },
    groupsTitle: 'Clera AI',
    itemsTitle: 'Featured',
    groups: [
      group('ai', 'Conversation', ['Chat', 'Message', 'Suggestions']),
      group('ai', 'Input', ['Prompt Input', 'Attachments', 'Voice Input']),
      group('ai', 'Output', ['Streaming Response', 'Reasoning', 'Sources']),
      group('ai', 'Agents', ['Tool Call', 'Task List', 'Approval']),
    ],
    footer: { label: 'View all AI components', href: '/ai/' },
    items: [
      {
        title: 'Chat',
        description: 'Message threads for assistants.',
        href: '/ai/chat/',
        preview: <ChatPreview />,
      },
      {
        title: 'Prompt input',
        description: 'A composer with attachments and send.',
        href: '/ai/prompt-input/',
        preview: <PromptPreview />,
      },
      {
        title: 'Streaming response',
        description: 'Answers that render as they arrive.',
        href: '/ai/streaming-response/',
        preview: <StreamPreview />,
      },
    ],
  },
  {
    label: 'Showcases',
    value: 'showcases',
    title: 'Showcases',
    description: 'Full pages built with Clera components, ready to copy.',
    footer: { label: 'View all showcases', href: '/showcases/' },
    items: [
      {
        title: 'Analytics dashboard',
        description: 'Charts, stats and filters together.',
        href: '/showcases/dashboard/',
        preview: <DashboardPreview />,
      },
      {
        title: 'Settings page',
        description: 'Forms, switches and sections.',
        href: '/showcases/settings/',
        preview: <SettingsPreview />,
      },
      {
        title: 'AI assistant',
        description: 'A full chat page built with Clera AI.',
        href: '/showcases/assistant/',
        preview: <AssistantPreview />,
      },
    ],
  },
]

export const isSectionActive = (
  pathname: string,
  section: NavigationMenuItemDef
) => {
  const hrefs = [section.href, ...(section.items ?? []).map(item => item.href)]
  const prefix = pathname.split('/')[1]
  return Boolean(prefix) && hrefs.some(href => href?.split('/')[1] === prefix)
}
