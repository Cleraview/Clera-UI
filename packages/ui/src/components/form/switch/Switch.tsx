import { forwardRef } from 'react'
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
      onChange,
      ...props
    },
    ref
  ) => {
    const showLabels =
      hasContent(checkedChildren) || hasContent(unCheckedChildren)

    return (
      <SwitchPrimitives.Root
        ref={ref}
        className={cn(styles.root({ size, variant }), className)}
        onCheckedChange={state => onChange?.(state)}
        {...props}
      >
        {showLabels && (
          <span className={styles.labels}>
            <span className={styles.checkedLabel}>{checkedChildren}</span>
            <span className={styles.uncheckedLabel}>{unCheckedChildren}</span>
          </span>
        )}
        <SwitchPrimitives.Thumb className={styles.thumb({ variant })} />
      </SwitchPrimitives.Root>
    )
  }
)

Switch.displayName = 'Switch'
