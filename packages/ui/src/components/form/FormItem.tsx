'use client'

import {
  useController,
  useFormContext,
  FieldValues,
  Path,
} from 'react-hook-form'
import { isValidElement, cloneElement, ReactElement, useId } from 'react'
import { cn } from '@/utils/tailwind'
import { itemRoot, errorText } from './styles'

export type FormItemProps<T extends FieldValues> = {
  name: Path<T>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  children: ReactElement<any>
  className?: string
}

export function FormItem<T extends FieldValues>({
  name,
  children,
  className,
}: FormItemProps<T>) {
  const { control } = useFormContext<T>()
  const {
    field: { onChange, onBlur, value, name: fieldName },
    fieldState,
  } = useController({ name, control })

  const hasError = !!fieldState.error
  const messageId = useId()
  const describedBy = hasError ? messageId : undefined

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const isMaskedInput = (children.type as any)?.displayName === 'MaskedInput'

  const injectedProps = isMaskedInput
    ? {
        rawValue: value ?? '',
        onRawChange: onChange,
        hasError,
        'aria-describedby': describedBy,
        name: fieldName,
        onBlur,
      }
    : {
        value: value ?? '',
        onChange,
        hasError,
        'aria-describedby': describedBy,
        name: fieldName,
        onBlur,
      }

  return (
    <div className={itemRoot(className)}>
      {isValidElement(children)
        ? cloneElement(children, injectedProps)
        : children}

      {hasError && (
        <p id={messageId} className={cn(errorText)}>
          {fieldState.error?.message || 'This field is required'}
        </p>
      )}
    </div>
  )
}
