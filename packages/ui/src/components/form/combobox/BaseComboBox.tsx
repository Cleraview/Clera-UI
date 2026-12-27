'use client'

import {
  forwardRef,
  useId,
  useState,
  Children,
  isValidElement,
  Fragment,
  type ReactNode,
  type ComponentPropsWithoutRef,
  type ElementRef,
  ReactElement,
  cloneElement,
} from 'react'
import * as Popover from '@radix-ui/react-popover'
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandLoading,
} from 'cmdk'
import { FormInputWrapper } from '../FormInputWrapper'
import type { ElementRadius } from '@/components/_core/element-config'
import { FiChevronDown } from 'react-icons/fi'
import {
  type FieldSize,
  fieldPaddings,
  floatingLabelBaseText,
} from '@/components/_core/field-config'
import { cn } from '@/utils/tailwind'
import { styles } from './styles'

export type BaseComboBoxProps = {
  id?: string
  label: string
  value?: string
  displayValue?: ReactNode
  placeholder?: string

  open: boolean
  onOpenChange: (open: boolean) => void

  searchValue: string
  onSearchChange: (value: string) => void
  shouldFilter?: boolean

  inputSize?: FieldSize
  rounded?: ElementRadius
  fullWidth?: boolean
  readOnly?: boolean
  disabled?: boolean
  required?: boolean
  hasError?: boolean
  'aria-describedby'?: string

  children: ReactNode
  className?: string
  triggerClassName?: string
  /** Custom node to render when there are no items */
  empty?: ReactNode
  /** Fallback empty message when `empty` is not provided */
  emptyMessage?: ReactNode
}

export const BaseComboBox = forwardRef<HTMLButtonElement, BaseComboBoxProps>(
  (
    {
      id: idProp,
      label,
      value,
      displayValue,
      placeholder = 'Select...',

      open,
      onOpenChange,

      searchValue,
      onSearchChange,
      shouldFilter = true,

      inputSize = 'md',
      rounded = 'sm',
      fullWidth,
      readOnly,
      disabled,
      required,
      hasError,
      'aria-describedby': ariaDescribedBy,
      children,
      empty,
      emptyMessage,
      className,
      triggerClassName,
    },
    ref
  ) => {
    const customId = useId()
    const inputId = idProp ?? customId
    const [hasFocus, setHasFocus] = useState(false)
    const filled = !!value

    const flatten = (nodes: ReactNode): ReactElement[] => {
      const out: ReactElement[] = []
      Children.forEach(nodes, node => {
        if (!isValidElement(node)) return
        if (node.type === Fragment) {
          const childNodes = (node.props as { children?: ReactNode }).children
          out.push(...flatten(childNodes))
        } else {
          out.push(node)
        }
      })
      return out
    }

    const renderedChildren: ReactNode[] = (() => {
      const flat = flatten(children)
      return flat.map((child, idx, arr) => {
        const next = arr[idx + 1] as ReactElement | undefined

        const isGroup =
          isValidElement(child) &&
          typeof (child.props as { heading?: unknown })?.heading !== 'undefined'
        const nextIsGroup =
          isValidElement(next) &&
          typeof (next?.props as { heading?: unknown })?.heading !== 'undefined'

        if (isValidElement(child) && child.type === ComboBoxItem) {
          const comboBoxChild = child as ReactElement<{ disabled?: boolean }>
          const { disabled } = comboBoxChild.props
          return (
            <Fragment key={idx}>
              {cloneElement(comboBoxChild, { disabled: !!disabled })}
              {isGroup && nextIsGroup && <div className={styles.separator} />}
            </Fragment>
          )
        }

        return (
          <Fragment key={idx}>
            {child}
            {isGroup && nextIsGroup && <div className={styles.separator} />}
          </Fragment>
        )
      })
    })()

    const contains = (nodes: ReactNode, type: unknown): boolean => {
      let found = false
      Children.forEach(nodes, node => {
        if (found || !isValidElement(node)) return
        if (node.type === type) {
          found = true
          return
        }
        const childNodes = (node.props as { children?: ReactNode })?.children
        if (childNodes && contains(childNodes, type)) found = true
      })
      return found
    }

    const loading = contains(children, ComboBoxLoading)

    return (
      <FormInputWrapper
        id={inputId}
        label={label}
        inputSize={inputSize}
        hasError={hasError}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        focused={open || hasFocus}
        filled={filled}
        fullWidth={fullWidth}
        rounded={rounded}
        className={className}
      >
        <Popover.Root open={open} onOpenChange={onOpenChange}>
          <Popover.Trigger
            ref={ref}
            id={inputId}
            role="combobox"
            aria-expanded={open}
            aria-label={label}
            aria-invalid={hasError || undefined}
            aria-describedby={ariaDescribedBy}
            aria-required={required || undefined}
            disabled={disabled || readOnly}
            className={cn(
              styles.triggerBase,
              styles.triggerFilledFalse,
              disabled ? styles.triggerTextDisabled : styles.triggerTextDefault,
              fieldPaddings[inputSize],
              triggerClassName
            )}
            onClick={() => !readOnly && onOpenChange(!open)}
            onFocus={() => setHasFocus(true)}
            onBlur={() => setHasFocus(false)}
          >
            <span
              className={cn(
                styles.placeholderSpan,
                floatingLabelBaseText[inputSize]
              )}
            >
              {placeholder}
            </span>
            <span
              data-filled={filled}
              className={cn(
                styles.valueAbsolute,
                hasError ? 'text-ds-destructive' : 'text-ds-default',
                !value && 'invisible',
                floatingLabelBaseText[inputSize]
              )}
            >
              {value ? displayValue : placeholder}
            </span>

            {FiChevronDown && (
              <FiChevronDown
                aria-hidden="true"
                className={cn(
                  styles.chevIcon,
                  hasError && 'text-ds-destructive!',
                  open && 'rotate-180'
                )}
              />
            )}
          </Popover.Trigger>

          <Popover.Portal>
            <Popover.Content
              className={styles.popoverContent}
              sideOffset={4}
              side="bottom"
              align="start"
            >
              <Command
                className={styles.command}
                shouldFilter={shouldFilter}
                aria-label={`${label} options`}
              >
                <CommandInput
                  className={cn(
                    styles.commandInputBase,
                    fieldPaddings[inputSize]
                  )}
                  placeholder="Search..."
                  value={searchValue}
                  onValueChange={onSearchChange}
                  aria-label={`Search ${label}`}
                />
                <CommandList className={styles.commandList}>
                  {renderedChildren}
                  {!loading && (
                    <CommandEmpty className={styles.empty}>
                      {empty ?? emptyMessage ?? 'No results found.'}
                    </CommandEmpty>
                  )}
                </CommandList>
              </Command>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </FormInputWrapper>
    )
  }
)
BaseComboBox.displayName = 'BaseComboBox'

export const ComboBoxItem = forwardRef<
  ElementRef<typeof CommandItem>,
  ComponentPropsWithoutRef<typeof CommandItem> & {
    inputSize?: FieldSize
    isSelected?: boolean
    disabled?: boolean
  }
>(({ className, inputSize = 'md', isSelected, disabled, ...props }, ref) => (
  <CommandItem
    ref={ref}
    className={cn(
      styles.commandItem,
      isSelected ? styles.commandItemSelected : styles.commandItemUnselected,
      disabled && styles.commandItemDisabled,
      floatingLabelBaseText[inputSize],
      className
    )}
    disabled={disabled}
    {...props}
  />
))
ComboBoxItem.displayName = 'ComboBoxItem'

export const ComboBoxGroup = forwardRef<
  ElementRef<typeof CommandGroup>,
  ComponentPropsWithoutRef<typeof CommandGroup>
>(({ className, ...props }, ref) => (
  <CommandGroup ref={ref} className={cn(styles.group, className)} {...props} />
))
ComboBoxGroup.displayName = 'ComboBoxGroup'

export const ComboBoxLoading = CommandLoading
