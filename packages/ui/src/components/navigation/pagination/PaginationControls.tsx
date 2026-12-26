'use client'

import { useId, useState, type ReactNode } from 'react'
import { Button } from '@/components/button'
import { Input, Select } from '@/components/form'
import { cn } from '@/utils/tailwind'
import { usePaginationState, type PaginationState } from './PaginationProvider'
import { fieldSizeFor, styles, type PaginationSize } from './styles'

export type PaginationInfoFormat =
  | 'range'
  | 'page'
  | ((state: PaginationState) => ReactNode)

export interface PaginationInfoProps {
  format?: PaginationInfoFormat
  size?: PaginationSize
  className?: string
}

export const PaginationInfo = ({
  format = 'range',
  size: sizeProp,
  className,
}: PaginationInfoProps) => {
  const state = usePaginationState('PaginationInfo')
  const size = sizeProp ?? state.size

  const content =
    typeof format === 'function' ? (
      format(state)
    ) : format === 'page' ? (
      <>
        Page <strong className={styles.strong}>{state.page}</strong> of{' '}
        <strong className={styles.strong}>{state.pageCount}</strong>
      </>
    ) : (
      <>
        Showing{' '}
        <strong className={styles.strong}>
          {state.rangeStart}–{state.rangeEnd}
        </strong>{' '}
        of <strong className={styles.strong}>{state.totalCount}</strong>
      </>
    )

  return (
    <p
      role="status"
      aria-live="polite"
      className={cn(styles.text(size), 'm-0', className)}
    >
      {content}
    </p>
  )
}

export interface PaginationPageSizeProps {
  options?: number[]
  label?: ReactNode
  size?: PaginationSize
  className?: string
}

export const PaginationPageSize = ({
  options = [10, 20, 50, 100],
  label = 'Rows per page',
  size: sizeProp,
  className,
}: PaginationPageSizeProps) => {
  const state = usePaginationState('PaginationPageSize')
  const size = sizeProp ?? state.size
  const id = useId()

  return (
    <div className={cn(styles.field, className)}>
      <label htmlFor={id} className={styles.fieldLabel(size)}>
        {label}
      </label>
      <div className={styles.pageSizeSelect}>
        <Select
          id={id}
          label=""
          fullWidth
          inputSize={fieldSizeFor[size]}
          disabled={state.disabled}
          value={String(state.pageSize)}
          options={options.map(option => ({
            value: String(option),
            label: String(option),
          }))}
          onChange={value => state.setPageSize(Number(value))}
        />
      </div>
    </div>
  )
}

export interface PaginationPageSelectProps {
  label?: ReactNode
  showTotal?: boolean
  size?: PaginationSize
  className?: string
}

export const PaginationPageSelect = ({
  label = 'Page',
  showTotal = true,
  size: sizeProp,
  className,
}: PaginationPageSelectProps) => {
  const state = usePaginationState('PaginationPageSelect')
  const size = sizeProp ?? state.size
  const id = useId()

  return (
    <div className={cn(styles.field, className)}>
      <label htmlFor={id} className={styles.fieldLabel(size)}>
        {label}
      </label>
      <div className={styles.pageSelect}>
        <Select
          id={id}
          label=""
          fullWidth
          inputSize={fieldSizeFor[size]}
          disabled={state.disabled}
          value={String(state.page)}
          options={Array.from({ length: state.pageCount }, (_, index) => ({
            value: String(index + 1),
            label: String(index + 1),
          }))}
          onChange={value => state.setPage(Number(value))}
        />
      </div>
      {showTotal && (
        <span className={styles.fieldLabel(size)}>of {state.pageCount}</span>
      )}
    </div>
  )
}

export interface PaginationJumpProps {
  label?: ReactNode
  buttonLabel?: ReactNode
  showButton?: boolean
  size?: PaginationSize
  className?: string
}

export const PaginationJump = ({
  label = 'Go to page',
  buttonLabel = 'Go',
  showButton = true,
  size: sizeProp,
  className,
}: PaginationJumpProps) => {
  const state = usePaginationState('PaginationJump')
  const size = sizeProp ?? state.size
  const id = useId()
  const [draft, setDraft] = useState('')

  return (
    <form
      className={cn(styles.field, className)}
      onSubmit={event => {
        event.preventDefault()
        const target = Number(draft)
        if (draft.trim() !== '' && Number.isFinite(target)) {
          state.setPage(target)
        }
        setDraft('')
      }}
    >
      <label htmlFor={id} className={styles.fieldLabel(size)}>
        {label}
      </label>
      <div className={styles.jumpInput}>
        <Input
          id={id}
          label=""
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          fullWidth
          inputSize={fieldSizeFor[size]}
          disabled={state.disabled}
          value={draft}
          onChange={event => setDraft(event.target.value.replace(/\D/g, ''))}
        />
      </div>
      {showButton && (
        <Button
          type="submit"
          size={size}
          variant="outlineLight"
          disabled={state.disabled}
        >
          {buttonLabel}
        </Button>
      )}
    </form>
  )
}
