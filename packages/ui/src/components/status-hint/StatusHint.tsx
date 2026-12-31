'use client'

import { forwardRef, useId, type Ref } from 'react'
import { RiArrowDownSLine } from 'react-icons/ri'
import { Popover } from '@/components/popover'
import { StatusHintIcon } from './StatusHintIcon'
import { useControllableState } from '@/hooks/utilities/use-controllable-state'
import { cn } from '@/utils/tailwind'
import { isRenderable } from './_utils'
import type { StatusHintProps } from './types'
import { statusHintStyles } from './styles'

export const StatusHint = forwardRef<HTMLElement, StatusHintProps>(
  (
    {
      label,
      description,
      variant = 'info',
      appearance = 'tinted',
      size = 'md',
      icon,
      title,
      children,
      openOn = 'click',
      side = 'bottom',
      align = 'start',
      popoverSize = 'md',
      open,
      defaultOpen = false,
      onOpenChange,
      className,
      classNames = {},
      ...props
    },
    ref
  ) => {
    const labelId = useId()
    const titleId = useId()
    const [isOpen, setIsOpen] = useControllableState({
      value: open,
      defaultValue: defaultOpen,
      onChange: onOpenChange,
    })
    const hasTitle = isRenderable(title)
    const hasContent = isRenderable(children)
    const isInteractive = hasTitle || hasContent
    const shownIcon =
      icon === undefined ? <StatusHintIcon variant={variant} /> : icon
    const rootClassName = cn(
      statusHintStyles.root({ variant, appearance, size, isInteractive }),
      className
    )

    const parts = (
      <>
        {isRenderable(shownIcon) && (
          <span
            data-slot="icon"
            aria-hidden="true"
            className={cn(
              statusHintStyles.icon({ variant, size }),
              classNames.icon
            )}
          >
            {shownIcon}
          </span>
        )}
        <span
          data-slot="text"
          className={cn(statusHintStyles.text, classNames.text)}
        >
          <span
            id={labelId}
            data-slot="label"
            className={cn(statusHintStyles.label, classNames.label)}
          >
            {label}
          </span>
          {isRenderable(description) && (
            <>
              {' '}
              <span
                data-slot="description"
                className={cn(
                  statusHintStyles.description({ appearance }),
                  classNames.description
                )}
              >
                {description}
              </span>
            </>
          )}
        </span>
      </>
    )

    if (!isInteractive) {
      return (
        <span
          ref={ref as Ref<HTMLSpanElement>}
          {...props}
          className={rootClassName}
        >
          {parts}
        </span>
      )
    }

    const trigger = (
      <button
        ref={ref as Ref<HTMLButtonElement>}
        {...props}
        type="button"
        className={rootClassName}
      >
        {parts}
        <span
          data-slot="indicator"
          aria-hidden="true"
          className={cn(
            statusHintStyles.indicator({ isOpen }),
            classNames.indicator
          )}
        >
          <RiArrowDownSLine />
        </span>
      </button>
    )

    return (
      <Popover
        trigger={trigger}
        open={isOpen}
        onOpenChange={setIsOpen}
        openOn={openOn}
        side={side}
        align={align}
        aria-labelledby={hasTitle ? titleId : labelId}
        data-slot="popover"
        className={cn(
          statusHintStyles.popover({ size: popoverSize }),
          classNames.popover
        )}
      >
        {hasTitle && (
          <div
            id={titleId}
            data-slot="title"
            className={cn(statusHintStyles.title, classNames.title)}
          >
            {title}
          </div>
        )}
        {hasContent && (
          <div
            data-slot="content"
            className={cn(statusHintStyles.content, classNames.content)}
          >
            {children}
          </div>
        )}
      </Popover>
    )
  }
)

StatusHint.displayName = 'StatusHint'
