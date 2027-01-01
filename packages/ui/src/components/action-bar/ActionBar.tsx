'use client'

import {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
  type AnimationEvent,
  type FocusEvent,
} from 'react'
import { Toolbar, ToolbarSeparator } from '@/components/toolbar'
import { ActionBarActions } from './ActionBarActions'
import { ActionBarButton } from './ActionBarButton'
import { ActionBarMenu } from './ActionBarMenu'
import { ActionBarSelection } from './ActionBarSelection'
import { ActionBarSeparator } from './ActionBarSeparator'
import { ActionBarProvider } from '@/contexts/action-bar/ActionBarContext'
import { usePresence } from '@/hooks/motion/use-presence'
import { cn } from '@/utils/tailwind'
import { useAnnouncedCount } from './_hooks/useAnnouncedCount'
import { useEscapeToClear } from './_hooks/useEscapeToClear'
import { useReturnFocus } from './_hooks/useReturnFocus'
import { useShownCount } from './_hooks/useShownCount'
import { formatCount, formatSelectAll, isLoadingAction } from './_utils'
import type { ActionBarClassNames, ActionBarProps } from './types'
import { actionBarStyles } from './styles'

const EXIT_TIMEOUT = 400
const NO_CLASS_NAMES: ActionBarClassNames = {}

const ActionBarRoot = forwardRef<HTMLDivElement, ActionBarProps>(
  (
    {
      count,
      total,
      onClear,
      onSelectAll,
      actions,
      children,
      label = 'Actions for the selection',
      countLabel = formatCount,
      selectAllLabel = formatSelectAll,
      clearLabel = 'Clear selection',
      placement = 'floating',
      variant = 'surface',
      busy = false,
      clearOnEscape = true,
      className,
      classNames = NO_CLASS_NAMES,
      onFocus,
      onAnimationEnd,
      ...props
    },
    ref
  ) => {
    const barRef = useRef<HTMLDivElement>(null)
    const isOpen = count > 0
    const presence = usePresence(isOpen, {
      appear: false,
      timeout: EXIT_TIMEOUT,
    })
    useImperativeHandle(ref, () => barRef.current as HTMLDivElement)
    const shownCount = useShownCount(count)
    const countText = countLabel(shownCount, total)
    const isBusy = busy || Boolean(actions?.some(isLoadingAction))
    const isAllSelected = total !== undefined && shownCount >= total
    const trackFocus = useReturnFocus(barRef, isOpen, presence.mounted)
    useAnnouncedCount(isOpen ? countText : null)
    useEscapeToClear(isOpen && clearOnEscape && !isBusy, onClear)
    const context = useMemo(
      () => ({ variant, isBusy, classNames }),
      [variant, isBusy, classNames]
    )

    if (!presence.mounted) return null

    const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
      trackFocus(event)
      onFocus?.(event)
    }

    const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
      presence.props.onAnimationEnd(event)
      onAnimationEnd?.(event)
    }

    return (
      <ActionBarProvider value={context}>
        <div
          data-slot="position"
          className={cn(
            actionBarStyles.position({ placement }),
            classNames.position
          )}
        >
          <Toolbar
            {...props}
            ref={barRef}
            aria-label={label}
            aria-busy={isBusy || undefined}
            data-state={presence.state}
            onFocus={handleFocus}
            onAnimationEnd={handleAnimationEnd}
            className={cn(actionBarStyles.root({ variant }), className)}
          >
            <ActionBarSelection
              countText={countText}
              selectAllText={selectAllLabel(total)}
              clearLabel={clearLabel}
              canSelectAll={Boolean(onSelectAll) && !isAllSelected}
              onSelectAll={onSelectAll}
              onClear={onClear}
            />
            <ToolbarSeparator
              data-slot="separator"
              className={cn(
                actionBarStyles.separator({ variant }),
                '@max-xl:hidden',
                classNames.separator
              )}
            />
            <div
              data-slot="actions"
              className={cn(actionBarStyles.actions, classNames.actions)}
            >
              {actions ? <ActionBarActions actions={actions} /> : children}
            </div>
          </Toolbar>
        </div>
      </ActionBarProvider>
    )
  }
)

ActionBarRoot.displayName = 'ActionBar'

export const ActionBar = Object.assign(ActionBarRoot, {
  Button: ActionBarButton,
  Menu: ActionBarMenu,
  Separator: ActionBarSeparator,
})
