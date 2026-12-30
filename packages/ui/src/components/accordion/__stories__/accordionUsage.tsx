import { RiCloudLine, RiMore2Fill } from 'react-icons/ri'
import { Accordion } from '@/components/accordion'
import { Button } from '@/components/button'
import { Collapsible } from '@/components/collapsible'
import { Dropdown } from '@/components/dropdown-menu'
import { Input, Switch } from '@/components/form'
import { FAQ_ITEMS } from './accordionSamples'
import type { ReactNode } from 'react'

const LONG_TITLE_ITEMS = [
  {
    value: 'billing',
    title:
      'If I change my plan in the middle of a month, how and when will I be billed for it?',
    content: 'The difference is added to your next invoice.',
  },
  {
    value: 'seats',
    title:
      'What happens to the seats of people who leave the workspace before renewal?',
    content: 'Their seats are freed and you are not billed for them.',
  },
]

const SHORT_TITLE_ITEMS = [
  {
    value: 'billing',
    title: 'Changing plans',
    content:
      'If you change plans in the middle of a month, the difference is added to your next invoice.',
  },
  {
    value: 'seats',
    title: 'Freeing up seats',
    content:
      'When someone leaves before renewal, their seat is freed and you are not billed for it.',
  },
]

export function HelpCenterScene() {
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-space-md">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Frequently asked questions
      </span>
      <Accordion items={FAQ_ITEMS} defaultValue="billing" headingLevel={3} />
    </div>
  )
}

export function SettingsFormScene() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Connection
      </span>
      <Input label="Server address" />
      <Collapsible title="Advanced settings" size="sm" headingLevel={4}>
        <div className="flex flex-col gap-space-md pt-space-xs">
          <Input label="Proxy address" />
          <Switch label="Cache responses" />
        </div>
      </Collapsible>
    </div>
  )
}

export function ShortTitlesPreview() {
  return <Accordion items={SHORT_TITLE_ITEMS} size="sm" />
}

export function LongTitlesPreview() {
  return <Accordion items={LONG_TITLE_ITEMS} size="sm" />
}

export function OptionalContentPreview() {
  return (
    <div className="flex flex-col gap-space-sm">
      <Input label="Email" />
      <Collapsible title="Advanced settings" size="sm">
        <Input label="Proxy address" />
      </Collapsible>
    </div>
  )
}

export function RequiredContentPreview() {
  return (
    <Collapsible title="Account details" size="sm">
      <div className="flex flex-col gap-space-sm">
        <Input label="Email" required />
        <Input label="Password" type="password" required />
      </div>
    </Collapsible>
  )
}

const DEPLOY_LABELS = ['Logs', 'Redeploy', 'Roll back', 'Promote', 'Settings']

const deployItem = (action: ReactNode) => [
  {
    value: 'production',
    title: 'Production',
    description: 'Deployed 2 hours ago',
    icon: <RiCloudLine />,
    content: 'Build 1482 is live on every region.',
    action,
  },
]

export function FewActionsPreview() {
  return (
    <Accordion
      size="sm"
      items={deployItem(
        <>
          <Button size="xs" variant="outlineSecondary">
            Redeploy
          </Button>
          <Dropdown
            align="end"
            items={['Logs', 'Roll back', 'Promote', 'Settings']}
            trigger={
              <Button
                size="xs"
                variant="outlineSecondary"
                aria-label="More actions for Production"
              >
                <RiMore2Fill aria-hidden />
              </Button>
            }
          />
        </>
      )}
    />
  )
}

export function ManyActionsPreview() {
  return (
    <Accordion
      size="sm"
      items={deployItem(
        <>
          {DEPLOY_LABELS.map(label => (
            <Button key={label} size="xs" variant="outlineSecondary">
              {label}
            </Button>
          ))}
        </>
      )}
    />
  )
}
