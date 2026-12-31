import { Badge } from '@/components/badge'

const tasks = [
  {
    name: 'Update onboarding copy',
    status: 'In review',
    variant: 'info' as const,
  },
  {
    name: 'Fix checkout rounding',
    status: 'Blocked',
    variant: 'destructive' as const,
  },
  { name: 'Dark mode for charts', status: 'Done', variant: 'success' as const },
]

export function TaskListScene() {
  return (
    <ul className="mx-auto flex max-w-lg flex-col divide-y divide-ds-default rounded-md border border-ds-default">
      {tasks.map(task => (
        <li
          key={task.name}
          className="flex items-center justify-between gap-space-md px-space-md py-space-sm"
        >
          <span className="text-ds-body-md text-ds-default">{task.name}</span>
          <Badge variant={task.variant} size="sm">
            {task.status}
          </Badge>
        </li>
      ))}
    </ul>
  )
}

export function NavCountScene() {
  return (
    <nav className="mx-auto flex max-w-xs flex-col gap-space-xs">
      {[
        ['Inbox', '12'],
        ['Assigned to me', '3'],
        ['Archive', null],
      ].map(([label, count]) => (
        <span
          key={label}
          className="flex items-center justify-between rounded-sm px-space-sm py-1.5 text-ds-body-md text-ds-default"
        >
          {label}
          {count ? (
            <Badge variant="light" size="sm" rounded="lg">
              {count}
            </Badge>
          ) : null}
        </span>
      ))}
    </nav>
  )
}

export function ShortLabelPreview() {
  return (
    <div className="flex gap-space-sm">
      <Badge variant="success">Paid</Badge>
      <Badge variant="warning">Due soon</Badge>
      <Badge variant="destructive">Overdue</Badge>
    </div>
  )
}

export function SentenceLabelPreview() {
  return (
    <Badge variant="warning">This invoice will be overdue in three days</Badge>
  )
}

export function FewBadgesPreview() {
  return (
    <div className="flex items-center gap-space-sm">
      <span className="text-ds-body-md text-ds-default">Checkout redesign</span>
      <Badge variant="info" size="sm">
        In review
      </Badge>
    </div>
  )
}

export function ManyBadgesPreview() {
  return (
    <div className="flex flex-wrap items-center gap-space-xs">
      <span className="text-ds-body-md text-ds-default">Checkout redesign</span>
      <Badge variant="info" size="sm">
        In review
      </Badge>
      <Badge variant="primary" size="sm">
        New
      </Badge>
      <Badge variant="warning" size="sm">
        Q3
      </Badge>
      <Badge variant="success" size="sm">
        Design
      </Badge>
      <Badge variant="light" size="sm">
        Web
      </Badge>
    </div>
  )
}
