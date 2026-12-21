import { forwardRef, useId } from 'react'
import * as SwitchPrimitives from '@radix-ui/react-switch'
import { cn } from '@/utils/tailwind'
import { styles } from './styles'

export type SwitchSize = 'sm' | 'md' | 'lg'

export type SwitchVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'info'
  | 'warning'
  | 'destructive'
  | 'light'

export type SwitchProps = Omit<
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>,
  'onChange' | 'onCheckedChange' | 'children'
> & {
  size?: SwitchSize
  variant?: SwitchVariant
  checkedChildren?: React.ReactNode
  unCheckedChildren?: React.ReactNode
  label?: React.ReactNode
  onChange?: (checked: boolean) => void
}

const hasContent = (node: React.ReactNode) =>
  node !== undefined && node !== null && node !== false

export const Switch = forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  SwitchProps
>(
  (
    {
      className,
      size = 'md',
      variant = 'primary',
      checkedChildren,
      unCheckedChildren,
      label,
      onChange,
      id: idProp,
      ...props
    },
    ref
  ) => {
    const autoId = useId()
    const id = idProp ?? autoId
    const labelId = `${id}-label`
    const hasLabel = hasContent(label)
    const showLabels =
      hasContent(checkedChildren) || hasContent(unCheckedChildren)

    const control = (
      <SwitchPrimitives.Root
        ref={ref}
        id={id}
        aria-labelledby={hasLabel ? labelId : undefined}
        className={cn(styles.root({ size, variant }), className)}
        onCheckedChange={state => onChange?.(state)}
        {...props}
      >
        {showLabels && (
          <span aria-hidden className={styles.labels}>
            <span className={styles.checkedLabel}>{checkedChildren}</span>
            <span className={styles.uncheckedLabel}>{unCheckedChildren}</span>
          </span>
        )}
        <SwitchPrimitives.Thumb className={styles.thumb({ variant })} />
      </SwitchPrimitives.Root>
    )

    if (!hasLabel) return control

    return (
      <span className={styles.field}>
        {control}
        <label
          id={labelId}
          htmlFor={id}
          className={cn(
            styles.label,
            styles.labelSize[size],
            props.disabled ? styles.labelDisabled : styles.labelEnabled
          )}
        >
          {label}
        </label>
      </span>
    )
  }
)

Switch.displayName = 'Switch'
