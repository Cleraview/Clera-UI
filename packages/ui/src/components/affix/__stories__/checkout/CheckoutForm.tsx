import { useState, type ReactNode } from 'react'
import { FiCreditCard } from 'react-icons/fi'
import { Card } from '@/components/card'
import { Input } from '@/components/form'
import { OptionCards } from './OptionCards'
import { DELIVERY_OPTIONS, PAYMENT_OPTIONS } from './checkoutData'

interface FormCardProps {
  title: string
  children: ReactNode
}

function FormCard({ title, children }: FormCardProps) {
  return (
    <Card bordered padding="lg" title={title} titleAs="h2">
      <Card.Content className="flex flex-col gap-space-md">
        {children}
      </Card.Content>
    </Card>
  )
}

interface CheckoutFormProps {
  delivery: string
  onDeliveryChange: (delivery: string) => void
}

export function CheckoutForm({
  delivery,
  onDeliveryChange,
}: CheckoutFormProps) {
  const [payment, setPayment] = useState('card')

  return (
    <div className="flex min-w-0 flex-col gap-space-md">
      <FormCard title="Delivery address">
        <div className="grid gap-space-md sm:grid-cols-6">
          <div className="sm:col-span-3">
            <Input label="First name" value="Maya" readOnly fullWidth />
          </div>
          <div className="sm:col-span-3">
            <Input label="Last name" value="Lindberg" readOnly fullWidth />
          </div>
          <div className="sm:col-span-6">
            <Input
              label="Street and number"
              value="128 Maple Street"
              readOnly
              fullWidth
            />
          </div>
          <div className="sm:col-span-2">
            <Input label="City" value="Portland" readOnly fullWidth />
          </div>
          <div className="sm:col-span-2">
            <Input label="State" value="Oregon" readOnly fullWidth />
          </div>
          <div className="sm:col-span-2">
            <Input label="Zip code" value="97205" readOnly fullWidth />
          </div>
        </div>
      </FormCard>

      <FormCard title="Delivery method">
        <OptionCards
          name="delivery"
          label="Delivery method"
          options={DELIVERY_OPTIONS}
          value={delivery}
          onChange={onDeliveryChange}
        />
      </FormCard>

      <FormCard title="Payment">
        <OptionCards
          name="payment"
          label="Payment method"
          options={PAYMENT_OPTIONS}
          value={payment}
          onChange={setPayment}
        />
        {payment === 'card' && (
          <div className="grid gap-space-md sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Input
                label="Card number"
                value="•••• •••• •••• 4242"
                icon={<FiCreditCard />}
                readOnly
                fullWidth
              />
            </div>
            <Input label="Expiry date" value="08/29" readOnly fullWidth />
            <Input label="Security code" value="•••" readOnly fullWidth />
          </div>
        )}
      </FormCard>
    </div>
  )
}
