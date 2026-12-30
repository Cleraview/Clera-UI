'use client'

import { useCallback, useEffect, useId } from 'react'
import { useCollapsibleGroupContext } from '../../../contexts/collapsible-group/CollapsibleGroupContext'
import { useControllableState } from '../use-controllable-state'

export type CollapsibleState = 'open' | 'closed'

export interface UseCollapsibleOptions {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  id?: string
  value?: string
}

export interface CollapsibleTriggerProps {
  id: string
  'aria-expanded': boolean
  'aria-controls': string
  onClick: () => void
  disabled?: boolean
  'data-collapsible-trigger': ''
}

export interface CollapsibleRegionProps {
  id: string
  inert?: boolean
  'data-state': CollapsibleState
}

export interface UseCollapsibleResult {
  isOpen: boolean
  state: CollapsibleState
  toggle: () => void
  setOpen: (open: boolean) => void
  triggerId: string
  regionId: string
  triggerProps: CollapsibleTriggerProps
  regionProps: CollapsibleRegionProps
}

export const useCollapsible = ({
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  id,
  value,
}: UseCollapsibleOptions = {}): UseCollapsibleResult => {
  const generatedId = useId()
  const baseId = id ?? generatedId
  const triggerId = `${baseId}-trigger`
  const regionId = `${baseId}-region`
  const group = useCollapsibleGroupContext()
  const groupValue = group && value !== undefined ? value : undefined
  const register = group?.register
  const [ownOpen, setOwnOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const isOpen =
    group && groupValue !== undefined ? group.isOpen(groupValue) : ownOpen

  useEffect(() => {
    if (!register || groupValue === undefined) return
    return register(groupValue)
  }, [register, groupValue])

  const setOpen = useCallback(
    (next: boolean) => {
      if (group && groupValue !== undefined) group.setOpen(groupValue, next)
      else setOwnOpen(next)
    },
    [group, groupValue, setOwnOpen]
  )

  const toggle = useCallback(() => {
    if (disabled) return
    setOpen(!isOpen)
  }, [disabled, isOpen, setOpen])

  const state: CollapsibleState = isOpen ? 'open' : 'closed'

  return {
    isOpen,
    state,
    toggle,
    setOpen,
    triggerId,
    regionId,
    triggerProps: {
      id: triggerId,
      'aria-expanded': isOpen,
      'aria-controls': regionId,
      onClick: toggle,
      disabled: disabled || undefined,
      'data-collapsible-trigger': '',
    },
    regionProps: {
      id: regionId,
      inert: isOpen ? undefined : true,
      'data-state': state,
    },
  }
}
