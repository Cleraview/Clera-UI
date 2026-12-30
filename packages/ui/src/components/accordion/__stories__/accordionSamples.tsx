import {
  RiCheckboxCircleFill,
  RiCloudLine,
  RiGitBranchLine,
  RiLoader2Line,
  RiBankCardLine,
  RiLockLine,
  RiTeamLine,
  RiTimeLine,
} from 'react-icons/ri'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import type { AccordionItem } from '@/components/accordion'

export const FAQ_ITEMS: AccordionItem[] = [
  {
    value: 'billing',
    title: 'How does billing work?',
    content:
      'You are billed on the first day of each month for every active member. Invoices are sent to the billing email and stay available under Settings.',
  },
  {
    value: 'security',
    title: 'Is my data safe?',
    content:
      'Data is encrypted in transit and at rest. You can turn on single sign-on and require two-step verification for everyone in the workspace.',
  },
  {
    value: 'cancel',
    title: 'Can I cancel at any time?',
    content:
      'Yes. Your plan stays active until the end of the billing period and you can export your data before it ends.',
  },
]

export const DETAILED_ITEMS: AccordionItem[] = [
  {
    value: 'billing',
    title: 'Billing',
    description: 'Plans, invoices and refunds',
    icon: <RiBankCardLine />,
    content:
      'Billed monthly for every active member. Refunds are issued within 5 working days.',
  },
  {
    value: 'members',
    title: 'Members',
    description: 'Invites, roles and seats',
    icon: <RiTeamLine />,
    content: 'Admins can invite people, change roles and free up seats.',
  },
  {
    value: 'security',
    title: 'Security',
    description: 'Sign-in and data protection',
    icon: <RiLockLine />,
    content: 'Turn on single sign-on and require two-step verification.',
  },
]

export const ACTION_ITEMS: AccordionItem[] = [
  {
    value: 'schedule',
    title: 'Backup schedule',
    description: 'Every day at 23:00',
    icon: <RiTimeLine />,
    content:
      'Backups keep the last 30 days. Older copies are removed automatically.',
    action: (
      <Button size="xs" variant="outlineSecondary">
        Edit
      </Button>
    ),
  },
  {
    value: 'members',
    title: 'Members',
    description: '12 of 20 seats used',
    icon: <RiTeamLine />,
    content: 'Invite people from Settings or share a sign-up link.',
    action: (
      <Button size="xs" variant="outlineSecondary">
        Invite
      </Button>
    ),
  },
]

const DEPLOY_ACTIONS = ['Logs', 'Redeploy', 'Roll back', 'Promote']

export const MANY_ACTION_ITEMS: AccordionItem[] = [
  {
    value: 'production',
    title: 'Production',
    description: 'Deployed 2 hours ago from main',
    icon: <RiCloudLine />,
    content: 'Build 1482 is live on every region. Health checks are passing.',
    action: (
      <>
        {DEPLOY_ACTIONS.map(label => (
          <Button key={label} size="xs" variant="outlineSecondary">
            {label}
          </Button>
        ))}
      </>
    ),
  },
  {
    value: 'preview',
    title: 'Preview',
    description: 'Deployed 5 minutes ago from feat/billing',
    icon: <RiGitBranchLine />,
    content: 'Share the preview link with reviewers before you merge.',
    action: (
      <span className="text-ds-body-sm text-ds-subtle">
        Waiting for 2 of 3 required checks
      </span>
    ),
  },
]

export const DISABLED_ITEMS: AccordionItem[] = [
  ...FAQ_ITEMS.slice(0, 2),
  {
    value: 'legacy',
    title: 'Legacy plans',
    content: 'Legacy plans were retired in 2025.',
    disabled: true,
  },
]

export const CHECKLIST_ITEMS: AccordionItem[] = [
  {
    value: 'products',
    title: 'Add products',
    icon: <RiCheckboxCircleFill className="text-ds-success" />,
    content: 'Your first 12 products are live in the store.',
    action: (
      <Badge variant="success" size="sm">
        Ready
      </Badge>
    ),
  },
  {
    value: 'app',
    title: 'Get the point of sale app',
    icon: <RiLoader2Line />,
    content:
      'Scan the QR code or send yourself a link to get the app. It is where you manage orders and track inventory on the go.',
  },
  {
    value: 'stock',
    title: 'Product price and stock',
    icon: <RiLoader2Line />,
    content: 'Set prices and stock levels for each product.',
  },
]
