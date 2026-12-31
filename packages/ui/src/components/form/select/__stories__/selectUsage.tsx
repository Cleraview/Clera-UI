import { Select } from '@/components/form/select'
import { Button } from '@/components/button'
import { RadioGroup } from '@/components/form/radio'

const countries = [
  { value: 'de', label: 'Germany' },
  { value: 'id', label: 'Indonesia' },
  { value: 'us', label: 'United States' },
]

export function ShippingScene() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-space-md rounded-md border border-ds-default p-space-lg">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Shipping address
      </span>
      <Select label="Country" options={countries} defaultValue="de" fullWidth />
      <Select
        label="Delivery speed"
        options={[
          { value: 'standard', label: 'Standard, 3 to 5 days' },
          { value: 'express', label: 'Express, next day' },
        ]}
        defaultValue="standard"
        fullWidth
      />
      <Button fullWidth>Continue</Button>
    </div>
  )
}

export function FewOptionsRadioPreview() {
  return (
    <RadioGroup
      defaultValue="monthly"
      options={[
        { value: 'monthly', label: 'Monthly' },
        { value: 'yearly', label: 'Yearly' },
      ]}
    />
  )
}

export function FewOptionsSelectPreview() {
  return (
    <Select
      label="Billing"
      options={[
        { value: 'monthly', label: 'Monthly' },
        { value: 'yearly', label: 'Yearly' },
      ]}
      defaultValue="monthly"
      fullWidth
    />
  )
}
