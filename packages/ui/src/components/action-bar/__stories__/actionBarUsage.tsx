import type { ReactNode } from 'react'
import { RiDeleteBinLine, RiDownloadLine, RiShareLine } from 'react-icons/ri'
import { ActionBar } from '@/components/action-bar'
import type { ActionBarAction, ActionBarProps } from '@/components/action-bar'
import { Card } from '@/components/card'
import {
  INVOICE_ACTIONS,
  InvoiceList,
  PHOTO_ACTIONS,
  PhotoGrid,
} from './actionBarExamples'
import { INVOICES } from './exampleData'

const noop = () => {}

type PictureProps = Partial<
  Pick<ActionBarProps, 'count' | 'variant' | 'onSelectAll'>
> & {
  actions?: ActionBarAction[]
}

const BarPicture = ({
  count = 2,
  actions = INVOICE_ACTIONS,
  ...props
}: PictureProps) => (
  <ActionBar
    placement="inline"
    count={count}
    total={24}
    onClear={noop}
    clearOnEscape={false}
    actions={actions}
    classNames={{ position: 'justify-center' }}
    {...props}
  />
)

const LOADING_ACTIONS = INVOICE_ACTIONS.map(action =>
  'label' in action && action.label === 'Download'
    ? { ...action, loading: true }
    : action
)

export const ANATOMY_PARTS = [
  { slot: 'count', description: 'How many things are selected.' },
  {
    slot: 'selectAll',
    description: 'Selects everything. It shows when you pass onSelectAll.',
  },
  { slot: 'clear', description: 'Clears the selection, like the Escape key.' },
  { slot: 'action', description: 'One button, with an icon and a label.' },
  {
    slot: 'separator',
    description: 'Sets apart actions that differ, like Delete.',
    index: 1,
  },
]

export const AnatomyBar = () => <BarPicture onSelectAll={noop} />

const StateCard = ({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) => (
  <Card
    bordered
    padding="md"
    contentSpacing="md"
    titleAs="p"
    title={title}
    description={description}
    className="bg-ds-elevation-surface-sunken"
  >
    <Card.Content>
      <div inert aria-hidden>
        {children}
      </div>
    </Card.Content>
  </Card>
)

export const StatePictures = () => (
  <div className="sb-unstyled my-space-lg! flex flex-col gap-space-md">
    <StateCard
      title="Some selected"
      description="The count, a way to select the rest and a way out."
    >
      <BarPicture onSelectAll={noop} />
    </StateCard>
    <StateCard
      title="All selected"
      description="Select all goes away, because nothing is left to pick."
    >
      <BarPicture count={24} onSelectAll={noop} />
    </StateCard>
    <StateCard
      title="Busy"
      description="The action that runs shows a spinner and the rest waits."
    >
      <BarPicture actions={LOADING_ACTIONS} onSelectAll={noop} />
    </StateCard>
    <StateCard
      title="Inverse"
      description="The opposite of the page color, so it stands out more."
    >
      <BarPicture variant="inverse" onSelectAll={noop} />
    </StateCard>
  </div>
)

export const PhoneScene = () => (
  <Card
    bordered
    roundedSize="lg"
    padding={null}
    className="mx-auto h-[440px] max-w-[390px]"
  >
    <Card.Content>
      <p className="m-0 px-space-md pt-space-lg pb-space-sm text-ds-heading-sm font-semibold">
        Invoices
      </p>
      <InvoiceList
        invoices={INVOICES.slice(0, 4)}
        selected={['INV-0231', 'INV-0232']}
        onToggle={noop}
      />
      <ActionBar
        placement="container"
        count={2}
        onClear={noop}
        clearOnEscape={false}
        actions={INVOICE_ACTIONS}
      />
    </Card.Content>
  </Card>
)

export const ListScene = () => (
  <div className="relative pb-20">
    <InvoiceList
      invoices={INVOICES.slice(0, 4)}
      selected={['INV-0232', 'INV-0234']}
      onToggle={noop}
    />
    <ActionBar
      placement="container"
      count={2}
      onClear={noop}
      clearOnEscape={false}
      actions={INVOICE_ACTIONS}
    />
  </div>
)

export const GridScene = () => (
  <div className="relative pb-20">
    <PhotoGrid selected={['Snowy mountains', 'Waterfall']} onToggle={noop} />
    <ActionBar
      placement="container"
      count={2}
      onClear={noop}
      clearOnEscape={false}
      actions={PHOTO_ACTIONS}
    />
  </div>
)

const SHARE: ActionBarAction = {
  label: 'Share',
  icon: <RiShareLine />,
  onSelect: noop,
}
const DOWNLOAD: ActionBarAction = {
  label: 'Download',
  icon: <RiDownloadLine />,
  onSelect: noop,
}
const REMOVE: ActionBarAction = {
  label: 'Delete',
  icon: <RiDeleteBinLine />,
  tone: 'destructive',
  onSelect: noop,
}

export const DeleteLastPreview = () => (
  <BarPicture actions={[SHARE, { type: 'separator' }, REMOVE]} />
)

export const DeleteFirstPreview = () => (
  <BarPicture actions={[{ ...REMOVE, tone: 'default' }, SHARE]} />
)

export const FewActionsPreview = () => (
  <BarPicture
    actions={[DOWNLOAD, { label: 'More actions', items: ['Copy', 'Move'] }]}
  />
)

export const ManyActionsPreview = () => (
  <BarPicture
    actions={['Download', 'Share', 'Copy', 'Move', 'Rename', 'Tag'].map(
      label => ({ label, onSelect: noop })
    )}
  />
)
