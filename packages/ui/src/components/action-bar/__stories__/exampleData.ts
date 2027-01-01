import CliffAtSunset from '@clera/assets/photos/nature/cliff-at-sunset.jpg'
import ForestAndSea from '@clera/assets/photos/nature/forest-and-sea.jpg'
import GreenValley from '@clera/assets/photos/nature/green-valley.jpg'
import MountainMeadow from '@clera/assets/photos/nature/mountain-meadow.jpg'
import SnowyMountains from '@clera/assets/photos/nature/snowy-mountains.jpg'
import Waterfall from '@clera/assets/photos/nature/waterfall.jpg'

export type InvoiceStatus = 'Paid' | 'Sent' | 'Overdue'

export interface Invoice {
  id: string
  customer: string
  amount: string
  status: InvoiceStatus
}

export const INVOICES: Invoice[] = [
  {
    id: 'INV-0231',
    customer: 'Northwind Studio',
    amount: '$4,200',
    status: 'Sent',
  },
  {
    id: 'INV-0232',
    customer: 'Halden Coffee',
    amount: '$180',
    status: 'Overdue',
  },
  { id: 'INV-0233', customer: 'Maya Chen', amount: '$960', status: 'Paid' },
  {
    id: 'INV-0234',
    customer: 'Atlas Print Co.',
    amount: '$1,340',
    status: 'Sent',
  },
  {
    id: 'INV-0235',
    customer: 'Juniper Health',
    amount: '$2,750',
    status: 'Overdue',
  },
]

export const PHOTOS = [
  { id: 'Snowy mountains', src: SnowyMountains },
  { id: 'Green valley', src: GreenValley },
  { id: 'Waterfall', src: Waterfall },
  { id: 'Mountain meadow', src: MountainMeadow },
  { id: 'Forest and sea', src: ForestAndSea },
  { id: 'Cliff at sunset', src: CliffAtSunset },
]
