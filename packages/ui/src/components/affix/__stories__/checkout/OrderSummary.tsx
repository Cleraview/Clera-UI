import { FiMinus, FiPlus } from 'react-icons/fi'
import { AspectRatio } from '@/components/aspect-ratio'
import { Button } from '@/components/button'
import { Card } from '@/components/card'
import {
  formatPrice,
  PRODUCTS,
  type Quantities,
  type readTotals,
} from './checkoutData'

interface QuantityStepperProps {
  name: string
  quantity: number
  onChange: (quantity: number) => void
}

function QuantityStepper({ name, quantity, onChange }: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-space-xs">
      <Button
        variant="outlineNeutral"
        size="xs"
        icon={<FiMinus />}
        aria-label={`Remove one ${name}`}
        disabled={quantity === 1}
        onClick={() => onChange(quantity - 1)}
      />
      <output className="w-5 text-center text-ds-label-md text-ds-default">
        {quantity}
      </output>
      <Button
        variant="outlineNeutral"
        size="xs"
        icon={<FiPlus />}
        aria-label={`Add one ${name}`}
        onClick={() => onChange(quantity + 1)}
      />
    </div>
  )
}

interface OrderSummaryProps {
  quantities: Quantities
  totals: ReturnType<typeof readTotals>
  onQuantityChange: (id: string, quantity: number) => void
}

export function OrderSummary({
  quantities,
  totals,
  onQuantityChange,
}: OrderSummaryProps) {
  const rows = [
    { label: 'Subtotal', value: formatPrice(totals.subtotal) },
    {
      label: 'Delivery',
      value: totals.deliveryPrice ? formatPrice(totals.deliveryPrice) : 'Free',
    },
  ]

  return (
    <Card bordered padding="lg" title="Your cart" titleAs="h2">
      <Card.Content className="flex flex-col gap-space-md">
        <ul className="flex flex-col gap-space-md">
          {PRODUCTS.map(({ id, name, detail, price, image }) => (
            <li key={id} className="flex gap-space-sm">
              <AspectRatio
                ratio="square"
                rounded="md"
                className="w-16 shrink-0 self-start"
              >
                <img src={image.src} alt="" />
              </AspectRatio>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-ds-label-md font-semibold text-ds-default">
                  {name}
                </span>
                <span className="text-ds-body-sm text-ds-subtle">{detail}</span>
                <div className="mt-1 flex items-center justify-between">
                  <QuantityStepper
                    name={name}
                    quantity={quantities[id]}
                    onChange={quantity => onQuantityChange(id, quantity)}
                  />
                  <span className="text-ds-label-md font-semibold text-ds-default">
                    {formatPrice(price * quantities[id])}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <dl className="flex flex-col gap-space-xs">
          {rows.map(({ label, value }) => (
            <div
              key={label}
              className="flex justify-between text-ds-body-md text-ds-subtle"
            >
              <dt>{label}</dt>
              <dd className="text-ds-default">{value}</dd>
            </div>
          ))}
          <div className="mt-space-xs flex items-baseline justify-between border-t border-ds-default pt-space-sm font-semibold text-ds-default">
            <dt className="text-ds-label-md">Total</dt>
            <dd className="text-ds-heading-md">{formatPrice(totals.total)}</dd>
          </div>
        </dl>
        <Button size="lg">Pay {formatPrice(totals.total)}</Button>
      </Card.Content>
    </Card>
  )
}
