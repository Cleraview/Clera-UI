'use client'

import React, { forwardRef, useId, useRef, useImperativeHandle } from 'react'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { FiCheck } from 'react-icons/fi'
import { cn } from '@/utils/tailwind'
import { styles } from './styles'
import type { ChoiceSize } from '@/components/_core/sizes'

export interface CheckboxProps extends Omit<
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
  'onChange'
> {
  label: React.ReactNode | string
  onChange?: (checked: boolean) => void
  inputSize?: ChoiceSize
}

export const Checkbox = forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(
  (
    {
      label,
      id: idProp,
      className,
      onChange,
      disabled,
      inputSize = 'md',
      ...props
    },
    ref
  ) => {
    const autoId = useId()
    const id = idProp || autoId
    const labelId = `${id}-label`
    const internalRef = useRef<HTMLButtonElement>(null)
    const hasCustomLabel = Boolean(typeof label !== 'string')

    useImperativeHandle(ref, () => internalRef.current as HTMLButtonElement)

    const handleWrapperClick = (e: React.MouseEvent) => {
      if ((e.target as HTMLElement).closest('button')) return
      if (disabled) return
      internalRef.current?.click()
    }

    return (
      <div
        role="none"
        onClick={handleWrapperClick}
        className={cn(
          styles.container(hasCustomLabel, inputSize),
          disabled && styles.disabledContainer,
          className
        )}
      >
        <span className={styles.slot}>
          <CheckboxPrimitive.Root
            ref={internalRef}
            id={id}
            aria-labelledby={label ? labelId : undefined}
            className={cn(
              styles.rootBase(inputSize),
              styles.rootChecked,
              styles.rootFocus,
              disabled ? styles.rootDisabled : styles.rootDefaultCursor
            )}
            onCheckedChange={onChange}
            disabled={disabled}
            {...props}
          >
            <CheckboxPrimitive.Indicator className={styles.indicator}>
              <FiCheck
                className={styles.indicatorIcon(inputSize)}
                strokeWidth={3}
              />
            </CheckboxPrimitive.Indicator>
          </CheckboxPrimitive.Root>
        </span>
        {label && (
          <span
            id={labelId}
            className={cn(
              styles.labelBase,
              disabled ? styles.labelDisabledCursor : styles.labelDefaultCursor
            )}
          >
            {typeof label === 'string' ? label : label}
          </span>
        )}
      </div>
    )
  }
)

Checkbox.displayName = CheckboxPrimitive.Root.displayName
