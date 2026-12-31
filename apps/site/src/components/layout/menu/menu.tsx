import type { NavigationMenuItemDef } from '@clera/ui'
import { ComingSoonBadge } from '~/components/layout/ComingSoonBadge'
import { docHref } from '~/content/links'
import { docLink, linkGroup, soonLink } from './_utils/links'
import {
  AssistantIllustration,
  BarIllustration,
  ButtonIllustration,
  ChatIllustration,
  DashboardIllustration,
  LineIllustration,
  PieIllustration,
  PromptIllustration,
  SettingsIllustration,
  StreamIllustration,
  SwitchIllustration,
  ToastIllustration,
} from '@clera/assets/illustrations/menu'

const AI_WASH =
  'bg-[radial-gradient(45%_80%_at_0%_0%,color-mix(in_oklab,var(--chart-ds-categorical-2)_16%,transparent),transparent),radial-gradient(40%_90%_at_100%_0%,color-mix(in_oklab,var(--chart-ds-categorical-5)_14%,transparent),transparent),radial-gradient(45%_80%_at_70%_100%,color-mix(in_oklab,var(--chart-ds-categorical-6)_14%,transparent),transparent),radial-gradient(35%_70%_at_20%_100%,color-mix(in_oklab,var(--chart-ds-categorical-1)_10%,transparent),transparent)]'

export const MENU: NavigationMenuItemDef[] = [
  { label: 'Foundations', href: docHref('Foundations') },
  {
    label: 'Components',
    value: 'components',
    groupsTitle: 'Components',
    itemsTitle: 'Featured',
    groups: [
      linkGroup('Form', [
        docLink('Components/Form/Input'),
        docLink('Components/Form/Select'),
        docLink('Components/Form/Checkbox'),
        docLink('Components/Form/Switch'),
      ]),
      linkGroup('Overlays', [
        docLink('Components/Dialog'),
        docLink('Components/Drawer'),
        docLink('Components/Popover'),
        docLink('Components/Tooltip'),
      ]),
      linkGroup('Feedback', [
        docLink('Components/Message/Banner'),
        docLink('Components/Message/Callout'),
        docLink('Components/Message/Toast'),
        docLink('Components/Progress/Progress Bar', 'Progress'),
        docLink('Components/Skeleton'),
        docLink('Components/Message/Status Hint'),
      ]),
      linkGroup('Navigation', [
        docLink('Components/Navigation/Breadcrumb'),
        docLink('Components/Navigation/Pagination'),
        docLink('Components/Navigation/Menu', 'Navigation Menu'),
        docLink('Components/Command'),
      ]),
    ],
    footer: { label: 'View all components', href: docHref('Components') },
    items: [
      {
        title: 'Button',
        description: 'Actions in every size, variant and state.',
        href: docHref('Components/Button'),
        preview: <ButtonIllustration />,
      },
      {
        title: 'Switch',
        description: 'Instant on and off settings.',
        href: docHref('Components/Form/Switch'),
        preview: <SwitchIllustration />,
      },
      {
        title: 'Toast',
        description: 'Short messages that confirm an action.',
        href: docHref('Components/Message/Toast'),
        preview: <ToastIllustration />,
      },
    ],
  },
  {
    label: 'Charts',
    value: 'charts',
    groupsTitle: 'Charts',
    itemsTitle: 'Featured',
    groups: [
      linkGroup('Comparison', [
        docLink('Charts/Bar'),
        docLink('Charts/Bar/Polar Bar'),
        docLink('Charts/Radar'),
      ]),
      linkGroup('Trends', [
        docLink('Charts/Line'),
        docLink('Charts/Line/Multi-X Line'),
        docLink('Charts/Line/Line Panels'),
      ]),
      linkGroup('Composition', [
        docLink('Charts/Pie'),
        docLink('Charts/Combo'),
      ]),
      linkGroup('Distribution', [
        docLink('Charts/Scatter'),
        docLink('Charts/Line/Line Matrix'),
      ]),
    ],
    footer: { label: 'View all charts', href: docHref('Charts/Overview') },
    items: [
      {
        title: 'Bar',
        description: 'Compare values across categories.',
        href: docHref('Charts/Bar'),
        preview: <BarIllustration />,
      },
      {
        title: 'Line',
        description: 'Show trends over time.',
        href: docHref('Charts/Line'),
        preview: <LineIllustration />,
      },
      {
        title: 'Pie',
        description: 'Show parts of a whole.',
        href: docHref('Charts/Pie'),
        preview: <PieIllustration />,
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
      linkGroup(
        'Conversation',
        ['Chat', 'Message', 'Suggestions'].map(soonLink)
      ),
      linkGroup(
        'Input',
        ['Prompt Input', 'Attachments', 'Voice Input'].map(soonLink)
      ),
      linkGroup(
        'Output',
        ['Streaming Response', 'Reasoning', 'Sources'].map(soonLink)
      ),
      linkGroup('Agents', ['Tool Call', 'Task List', 'Approval'].map(soonLink)),
    ],
    footer: { label: 'View all AI components', badge: <ComingSoonBadge /> },
    items: [
      {
        title: 'Chat',
        description: 'Message threads for assistants.',
        badge: <ComingSoonBadge />,
        preview: <ChatIllustration />,
      },
      {
        title: 'Prompt input',
        description: 'A composer with attachments and send.',
        badge: <ComingSoonBadge />,
        preview: <PromptIllustration />,
      },
      {
        title: 'Streaming response',
        description: 'Answers that render as they arrive.',
        badge: <ComingSoonBadge />,
        preview: <StreamIllustration />,
      },
    ],
  },
  {
    label: 'Showcases',
    value: 'showcases',
    title: 'Showcases',
    description: 'Full pages built with Clera components, ready to copy.',
    footer: { label: 'View all showcases', badge: <ComingSoonBadge /> },
    items: [
      {
        title: 'Analytics dashboard',
        description: 'Charts, stats and filters together.',
        badge: <ComingSoonBadge />,
        preview: <DashboardIllustration />,
      },
      {
        title: 'Settings page',
        description: 'Forms, switches and sections.',
        badge: <ComingSoonBadge />,
        preview: <SettingsIllustration />,
      },
      {
        title: 'AI assistant',
        description: 'A full chat page built with Clera AI.',
        badge: <ComingSoonBadge />,
        preview: <AssistantIllustration />,
      },
    ],
  },
]
