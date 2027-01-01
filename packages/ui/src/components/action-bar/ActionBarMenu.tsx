'use client'

import {
  forwardRef,
  type KeyboardEvent,
  type PointerEvent,
  useMemo,
} from 'react'
import { RiMoreFill } from 'react-icons/ri'
import { Dropdown } from '@/components/dropdown-menu'
import { ActionBarButton } from './ActionBarButton'
import { useActionBar } from '@/contexts/action-bar/ActionBarContext'
import { toMenuItems } from './_utils'
import type { ActionBarMenuProps } from './types'

const OPENING_KEYS = ['Enter', ' ', 'ArrowDown']

export const ActionBarMenu = forwardRef<HTMLButtonElement, ActionBarMenuProps>(
  (
    {
      items,
      align = 'end',
      icon = <RiMoreFill />,
      hideLabel = true,
      loading = false,
      onSelect,
      ...props
    },
    ref
  ) => {
    const { isBusy, classNames } = useActionBar('ActionBar.Menu')
    const isBlocked = isBusy || loading
    const menuItems = useMemo(() => toMenuItems(items), [items])

    const blockPointer = (event: PointerEvent<HTMLButtonElement>) => {
      if (isBlocked) event.preventDefault()
    }

    const blockKeys = (event: KeyboardEvent<HTMLButtonElement>) => {
      if (isBlocked && OPENING_KEYS.includes(event.key)) event.preventDefault()
    }

    return (
      <Dropdown
        items={menuItems}
        align={align}
        onSelect={value => onSelect?.(value)}
        className={classNames.menu}
        trigger={
          <ActionBarButton
            {...props}
            ref={ref}
            icon={icon}
            hideLabel={hideLabel}
            loading={loading}
            onPointerDown={blockPointer}
            onKeyDown={blockKeys}
          />
        }
      />
    )
  }
)

ActionBarMenu.displayName = 'ActionBar.Menu'
