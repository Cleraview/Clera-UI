'use client'

import { FC, ReactNode } from 'react'
import { Checkbox } from './Checkbox'
import { cn } from '@/utils/tailwind'
import { checkboxGroupVariants, CheckboxGroupVariantProps } from './styles'
import type { ChoiceSize } from '@/components/_core/sizes'
import { useControllableState } from '@/hooks/use-controllable-state'

export type CheckboxOption = {
  id?: string
  label: ReactNode
  value: string
  disabled?: boolean
}

export interface CheckboxGroupProps extends CheckboxGroupVariantProps {
  name?: string
  value?: string[]
  defaultValue?: string[]
  onChange?: (values: string[]) => void
  options: CheckboxOption[]
  disabled?: boolean
  className?: string
  inputSize?: ChoiceSize
}

export const CheckboxGroup: FC<CheckboxGroupProps> = ({
  name,
  value,
  defaultValue = [],
  onChange,
  options,
  disabled,
  className,
  layout = 'vertical',
  gap = 'md',
  inputSize,
}) => {
  const [selected, setSelected] = useControllableState({
    value,
    defaultValue,
    onChange,
  })

  const toggle = (val: string, checked: boolean) =>
    setSelected(current =>
      checked
        ? current.includes(val)
          ? current
          : [...current, val]
        : current.filter(item => item !== val)
    )

  const containerClass = className
    ? cn(className)
    : checkboxGroupVariants({ layout, gap })

  return (
    <div className={containerClass} role="group" aria-label={name}>
      {options.map(opt => (
        <Checkbox
          key={opt.value}
          id={opt.id}
          name={name}
          value={opt.value}
          checked={selected.includes(opt.value)}
          disabled={disabled || opt.disabled}
          label={opt.label}
          inputSize={inputSize}
          onChange={checked => toggle(opt.value, checked)}
        />
      ))}
    </div>
  )
}

export default CheckboxGroup
