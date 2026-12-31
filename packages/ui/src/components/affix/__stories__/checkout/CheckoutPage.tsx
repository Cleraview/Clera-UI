import { useState } from 'react'
import { Affix } from '@/components/affix'
import { Breadcrumb } from '@/components/navigation'
import { CheckoutForm } from './CheckoutForm'
import { OrderSummary } from './OrderSummary'
import { cn } from '@/utils/tailwind'
import { readTotals, type Quantities } from './checkoutData'
import type { AffixProps } from '@/components/affix'

export function CheckoutPage(props: AffixProps) {
  const [quantities, setQuantities] = useState<Quantities>({
    mountains: 1,
    forest: 2,
  })
  const [delivery, setDelivery] = useState('standard')

  return (
    <div className="min-h-screen w-full bg-ds-elevation-surface-sunken">
      <main className="mx-auto flex max-w-5xl flex-col gap-space-md p-space-lg">
        <Breadcrumb
          size="sm"
          items={[{ label: 'Cart', href: '#cart' }, { label: 'Checkout' }]}
        />
        <h1 className="text-ds-heading-xl font-semibold text-ds-default">
          Checkout
        </h1>
        <div
          className={cn(
            'flex flex-col gap-space-md md:grid md:grid-cols-[minmax(0,1fr)_20rem]',
            props.side === 'bottom' ? 'md:items-end' : 'md:items-start'
          )}
        >
          <CheckoutForm delivery={delivery} onDeliveryChange={setDelivery} />
          <Affix {...props}>
            <OrderSummary
              quantities={quantities}
              totals={readTotals(quantities, delivery)}
              onQuantityChange={(id, quantity) =>
                setQuantities(current => ({ ...current, [id]: quantity }))
              }
            />
          </Affix>
        </div>
      </main>
    </div>
  )
}
