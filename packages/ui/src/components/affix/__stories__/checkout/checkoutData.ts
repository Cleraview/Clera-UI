import forestAndSea from '@clera/assets/photos/nature/forest-and-sea.jpg'
import snowyMountains from '@clera/assets/photos/nature/snowy-mountains.jpg'

export const PRODUCTS = [
  {
    id: 'mountains',
    name: 'Snowy mountains',
    detail: 'Oak frame, 50 × 70 cm',
    price: 120,
    image: snowyMountains,
  },
  {
    id: 'forest',
    name: 'Forest and sea',
    detail: 'No frame, 30 × 40 cm',
    price: 45,
    image: forestAndSea,
  },
]

export const DELIVERY_OPTIONS = [
  { value: 'standard', name: 'Standard', detail: '3 to 5 days', price: 0 },
  { value: 'express', name: 'Express', detail: 'Next day', price: 9 },
]

export const PAYMENT_OPTIONS = [
  { value: 'card', name: 'Card', detail: 'Credit or debit' },
  { value: 'transfer', name: 'Bank transfer', detail: 'Ships once it arrives' },
]

export type Quantities = Record<string, number>

export const formatPrice = (price: number) => `$${price.toFixed(2)}`

export const readTotals = (quantities: Quantities, delivery: string) => {
  const subtotal = PRODUCTS.reduce(
    (sum, { id, price }) => sum + price * quantities[id],
    0
  )
  const deliveryPrice =
    DELIVERY_OPTIONS.find(({ value }) => value === delivery)?.price ?? 0
  return {
    subtotal,
    deliveryPrice,
    total: subtotal + deliveryPrice,
  }
}
