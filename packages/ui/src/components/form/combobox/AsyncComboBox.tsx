'use client'

import {
  forwardRef,
  useState,
  useEffect,
  useMemo,
  useCallback,
  isValidElement,
  ReactNode,
} from 'react'
import { Skeleton } from '@/components/skeleton'
import { debounce } from '@/utils/debounce'
import {
  BaseComboBox,
  ComboBoxItem,
  ComboBoxGroup,
  ComboBoxLoading,
} from './BaseComboBox'
import { styles } from './styles'
import { type FieldSize } from '@/components/_core/field-config'
import type { ElementRadius } from '@/components/_core/element-config'

export type AsyncComboBoxOption = {
  value: string
  label: ReactNode
  group?: string
  disabled?: boolean
  [key: string]: unknown
}

type OptionGroups = Record<string, AsyncComboBoxOption[]>

type LoadingState = boolean | ReactNode | ((count: number) => ReactNode)

export type AsyncComboBoxProps = {
  id?: string
  label: string
  fullWidth?: boolean
  readOnly?: boolean
  disabled?: boolean
  required?: boolean
  inputSize?: FieldSize
  rounded?: ElementRadius
  value?: string
  hasError?: boolean
  'aria-describedby'?: string
  className?: string
  placeholder?: string
  onChange?: (value: string) => void
  onBlur?: () => void

  loadOptions: (search: string) => Promise<OptionGroups>
  loadDefaultOptions?: () => Promise<OptionGroups>
  loading?: LoadingState
  loadingItemCount?: number
  renderItem: (option: AsyncComboBoxOption) => ReactNode
  notFoundContent?: ReactNode
  debounceMs?: number
  onValueChange?: (search: string) => void
}

export const AsyncComboBox = forwardRef<HTMLButtonElement, AsyncComboBoxProps>(
  (
    {
      id,
      label,
      fullWidth,
      required,
      disabled,
      readOnly,
      className,
      inputSize = 'md',
      rounded = 'sm',
      value,
      hasError,
      'aria-describedby': ariaDescribedBy,
      placeholder,
      onChange,
      onBlur,
      loadOptions,
      loadDefaultOptions,
      loading: loadingProp,
      loadingItemCount = 3,
      renderItem,
      notFoundContent,
      debounceMs = 300,
      onValueChange,
    },
    ref
  ) => {
    const [open, setOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [search, setSearch] = useState('')
    const [options, setOptions] = useState<OptionGroups>({})
    const [selectedOption, setSelectedOption] =
      useState<AsyncComboBoxOption | null>(null)

    const allOptionsFlat = useMemo(
      () => Object.values(options).flat(),
      [options]
    )

    // totalItems handled by BaseComboBox, so no local usage required

    useEffect(() => {
      if (value) {
        const found = allOptionsFlat.find(opt => opt.value === value)
        if (found) setSelectedOption(found)
      } else {
        setSelectedOption(null)
      }
    }, [value, allOptionsFlat])

    const performSearch = useCallback(
      (query: string) => {
        setIsLoading(true)
        loadOptions(query).then(newOptions => {
          setOptions(newOptions)
          setIsLoading(false)
        })
      },
      [loadOptions]
    )

    const debouncedSearch = useMemo(
      () => debounce(performSearch, debounceMs),
      [performSearch, debounceMs]
    )

    useEffect(() => {
      if (!open) return

      if (search === '' && loadDefaultOptions) {
        setIsLoading(true)
        loadDefaultOptions().then(defaults => {
          setOptions(defaults)
          setIsLoading(false)
        })
      } else if (open && search) {
        debouncedSearch(search)
      }

      return () => debouncedSearch.cancel()
    }, [search, open, loadDefaultOptions, debouncedSearch])

    const handleSearchChange = (val: string) => {
      setSearch(val)
      onValueChange?.(val)
    }

    const handleSelect = (val: string) => {
      const selected = allOptionsFlat.find(opt => opt.value === val)
      setSelectedOption(selected || null)
      onChange?.(val)
      setOpen(false)
    }

    const effectiveLoading = loadingProp ?? isLoading

    const renderLoading = () => {
      if (typeof loadingProp === 'function')
        return loadingProp(loadingItemCount)

      if (isValidElement(loadingProp)) return loadingProp

      return Array.from({ length: loadingItemCount }).map((_, i) => (
        <div key={i} className={styles.loadingRow}>
          <Skeleton rounded="sm" className="h-6 w-6" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      ))
    }

    return (
      <BaseComboBox
        ref={ref}
        id={id}
        label={label}
        value={value}
        displayValue={selectedOption?.label}
        placeholder={placeholder}
        open={open}
        onOpenChange={isOpen => {
          setOpen(isOpen)
          if (!isOpen) onBlur?.()
        }}
        searchValue={search}
        onSearchChange={handleSearchChange}
        inputSize={inputSize}
        rounded={rounded}
        fullWidth={fullWidth}
        readOnly={readOnly}
        disabled={disabled}
        required={required}
        hasError={hasError}
        aria-describedby={ariaDescribedBy}
        className={className}
        empty={notFoundContent}
        shouldFilter={false}
      >
        {effectiveLoading ? (
          <ComboBoxLoading>
            <span className="sr-only" role="status">
              Loading results...
            </span>
            {renderLoading()}
          </ComboBoxLoading>
        ) : (
          <>
            {Object.entries(options)
              .filter(([, items]) => items && items.length > 0)
              .map(([group, items]) => (
                <ComboBoxGroup key={group} heading={group}>
                  {items.map(option => (
                    <ComboBoxItem
                      key={option.value}
                      value={option.value}
                      onSelect={handleSelect}
                      inputSize={inputSize}
                      isSelected={option.value === value}
                      disabled={option.disabled}
                    >
                      {renderItem(option)}
                    </ComboBoxItem>
                  ))}
                </ComboBoxGroup>
              ))}
          </>
        )}
      </BaseComboBox>
    )
  }
)
AsyncComboBox.displayName = 'AsyncComboBox'
