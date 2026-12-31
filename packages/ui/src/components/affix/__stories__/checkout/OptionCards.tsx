import { Card } from '@/components/card'
import { Radio, RadioGroup } from '@/components/form'
import { formatPrice } from './checkoutData'

interface Option {
  value: string
  name: string
  detail: string
  price?: number
}

interface OptionCardsProps {
  name: string
  label: string
  options: Option[]
  value: string
  onChange: (value: string) => void
}

const priceLabel = (price: number) =>
  price === 0 ? 'Free' : formatPrice(price)

function OptionLabel({ option }: { option: Option }) {
  return (
    <span className="flex justify-between gap-space-sm">
      <span className="flex flex-col">
        <span className="text-ds-label-md font-semibold text-ds-default">
          {option.name}
        </span>
        <span className="text-ds-body-sm text-ds-subtle">{option.detail}</span>
      </span>
      {option.price !== undefined && (
        <span className="text-ds-label-md font-semibold text-ds-default">
          {priceLabel(option.price)}
        </span>
      )}
    </span>
  )
}

export function OptionCards({
  name,
  label,
  options,
  value,
  onChange,
}: OptionCardsProps) {
  return (
    <RadioGroup
      name={name}
      aria-label={label}
      value={value}
      onChange={onChange}
      className="grid gap-space-md sm:grid-cols-2"
    >
      {options.map(option => (
        <Card
          key={option.value}
          bordered
          padding={null}
          className="transition-colors hover:bg-ds-elevation-surface-hovered has-checked:border-ds-selected has-checked:bg-ds-selected"
        >
          <Card.Content>
            <Radio
              value={option.value}
              label={<OptionLabel option={option} />}
              className="w-full cursor-pointer p-space-md [&>label]:flex-1"
            />
          </Card.Content>
        </Card>
      ))}
    </RadioGroup>
  )
}
