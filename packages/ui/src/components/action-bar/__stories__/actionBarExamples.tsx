import type { ReactNode } from 'react'
import {
  RiCheckLine,
  RiDeleteBinLine,
  RiDownloadLine,
  RiFolderLine,
} from 'react-icons/ri'
import type { ActionBarAction } from '@/components/action-bar'
import { Badge } from '@/components/badge'
import { Card } from '@/components/card'
import { Checkbox } from '@/components/form/checkbox'
import { cn } from '@/utils/tailwind'
import { INVOICES, PHOTOS } from './exampleData'
import type { Invoice, InvoiceStatus } from './exampleData'

const noop = () => {}

export const INVOICE_ACTIONS: ActionBarAction[] = [
  { label: 'Download', icon: <RiDownloadLine />, onSelect: noop },
  { label: 'Mark as paid', icon: <RiCheckLine />, onSelect: noop },
  { label: 'More actions', items: ['Mark as sent', 'Mark as overdue'] },
  { type: 'separator' },
  {
    label: 'Delete',
    icon: <RiDeleteBinLine />,
    tone: 'destructive',
    onSelect: noop,
  },
]

export const PHOTO_ACTIONS: ActionBarAction[] = [
  { label: 'Move', icon: <RiFolderLine />, onSelect: noop },
  { label: 'Download', icon: <RiDownloadLine />, onSelect: noop },
  { type: 'separator' },
  {
    label: 'Delete',
    icon: <RiDeleteBinLine />,
    tone: 'destructive',
    onSelect: noop,
  },
]

const STATUS_VARIANTS: Record<
  InvoiceStatus,
  'success' | 'info' | 'destructive'
> = {
  Paid: 'success',
  Sent: 'info',
  Overdue: 'destructive',
}

const FILLS_CARD = 'static w-full before:absolute before:inset-0'

interface PageFrameProps {
  children: ReactNode
  className?: string
}

export const PageFrame = ({ children, className }: PageFrameProps) => (
  <Card
    bordered
    padding={null}
    className={cn(
      'w-[min(720px,calc(100vw-4rem))] transform-gpu pb-20 text-ds-default',
      className
    )}
  >
    <Card.Content>{children}</Card.Content>
  </Card>
)

interface SelectableProps {
  selected: string[]
  onToggle: (id: string) => void
}

interface InvoiceListProps extends SelectableProps {
  invoices?: Invoice[]
}

export const InvoiceList = ({
  invoices = INVOICES,
  selected,
  onToggle,
}: InvoiceListProps) => (
  <ul aria-label="Invoices" className="m-0 list-none p-0">
    {invoices.map(({ id, customer, amount, status }) => {
      const isSelected = selected.includes(id)
      return (
        <li
          key={id}
          className={cn(
            'flex items-center gap-space-md border-b border-ds-default px-space-md py-space-sm',
            isSelected && 'bg-ds-selected'
          )}
        >
          <Checkbox
            checked={isSelected}
            onChange={() => onToggle(id)}
            className="min-w-0 flex-1"
            label={
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-ds-label-md font-semibold text-ds-default">
                  {customer}
                </span>
                <span className="text-ds-body-sm text-ds-default">{id}</span>
              </span>
            }
          />
          <Badge variant={STATUS_VARIANTS[status]} size="sm">
            {status}
          </Badge>
          <span className="w-16 text-end text-ds-label-md font-semibold tabular-nums">
            {amount}
          </span>
        </li>
      )
    })}
  </ul>
)

export const PhotoGrid = ({ selected, onToggle }: SelectableProps) => (
  <ul
    aria-label="Photos"
    className="m-0 grid list-none grid-cols-2 gap-space-md p-space-md sm:grid-cols-3"
  >
    {PHOTOS.map(({ id, src }) => {
      const isSelected = selected.includes(id)
      return (
        <li key={id}>
          <Card
            bordered
            paddingAxis="all"
            thumbnail={src}
            classNames={{ thumbnail: 'rounded-none' }}
            className={cn(
              'transition-colors hover:bg-ds-elevation-surface-hovered',
              isSelected &&
                'border-ds-selected bg-ds-selected hover:bg-ds-selected-hovered'
            )}
          >
            <Card.Content>
              <Checkbox
                checked={isSelected}
                onChange={() => onToggle(id)}
                label={id}
                className={FILLS_CARD}
              />
            </Card.Content>
          </Card>
        </li>
      )
    })}
  </ul>
)
