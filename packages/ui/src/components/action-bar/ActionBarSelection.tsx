'use client'

import { useEffect, useRef } from 'react'
import { RiCloseLine } from 'react-icons/ri'
import { ToolbarButton } from '@/components/toolbar'
import { useActionBar } from '@/contexts/action-bar/ActionBarContext'
import { cn } from '@/utils/tailwind'
import { actionBarStyles } from './styles'

interface ActionBarSelectionProps {
  countText: string
  selectAllText: string
  clearLabel: string
  canSelectAll: boolean
  onSelectAll?: () => void
  onClear: () => void
}

export const ActionBarSelection = ({
  countText,
  selectAllText,
  clearLabel,
  canSelectAll,
  onSelectAll,
  onClear,
}: ActionBarSelectionProps) => {
  const { variant, isBusy, classNames } = useActionBar('ActionBar')
  const clearRef = useRef<HTMLButtonElement>(null)
  const usedSelectAll = useRef(false)

  useEffect(() => {
    if (!canSelectAll && usedSelectAll.current) clearRef.current?.focus()
    usedSelectAll.current = false
  }, [canSelectAll])

  const handleSelectAll = () => {
    if (isBusy) return
    usedSelectAll.current = true
    onSelectAll?.()
  }

  const handleClear = () => {
    if (!isBusy) onClear()
  }

  return (
    <div
      data-slot="selection"
      className={cn(actionBarStyles.selection, classNames.selection)}
    >
      <span
        data-slot="count"
        className={cn(actionBarStyles.count, classNames.count)}
      >
        {countText}
      </span>
      {canSelectAll && (
        <ToolbarButton
          data-slot="selectAll"
          aria-disabled={isBusy || undefined}
          onClick={handleSelectAll}
          className={cn(
            actionBarStyles.item({ variant, tone: 'accent', isLoading: false }),
            classNames.selectAll
          )}
        >
          {selectAllText}
        </ToolbarButton>
      )}
      <ToolbarButton
        ref={clearRef}
        data-slot="clear"
        label={clearLabel}
        icon={<RiCloseLine />}
        aria-disabled={isBusy || undefined}
        onClick={handleClear}
        className={cn(
          actionBarStyles.item({ variant, tone: 'default', isLoading: false }),
          classNames.clear
        )}
      />
    </div>
  )
}
