'use client'

import {
  type ReactNode,
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
} from 'react'
import { RiArrowDownSLine, RiCloseLine } from 'react-icons/ri'
import { BannerIcon } from './BannerIcon'
import { BannerIconButton } from './BannerIconButton'
import { cn } from '@/utils/tailwind'
import { useCollapsible } from '@/hooks/utilities/use-collapsible'
import { useControllableState } from '@/hooks/utilities/use-controllable-state'
import {
  resolveBannerRole,
  resolveCloseOptions,
  resolveCollapseOptions,
} from './_utils'
import { useFocusAfterClose } from './_hooks/useFocusAfterClose'
import type { BannerProps } from './types'
import { bannerStyles, descriptionColor, iconColor } from './styles'

const isFilled = (node: ReactNode) =>
  node !== null && node !== undefined && node !== false && node !== ''

export const Banner = forwardRef<HTMLDivElement, BannerProps>(
  (
    {
      title,
      description,
      details,
      icon,
      iconLabel,
      action,
      actionPlacement = 'side',
      actionDirection = 'horizontal',
      truncate = false,
      variant = 'primary',
      rounded,
      fullWidth = false,
      align = 'start',
      layout = 'stacked',
      role,
      closable = false,
      open,
      defaultOpen = true,
      onOpenChange,
      collapsible = false,
      expanded,
      defaultExpanded = true,
      onExpandedChange,
      classNames = {},
      className,
      ...rootProps
    },
    forwardedRef
  ) => {
    const rootRef = useRef<HTMLDivElement>(null)
    useImperativeHandle(forwardedRef, () => rootRef.current as HTMLDivElement)

    const [isOpen, setOpen] = useControllableState({
      value: open,
      defaultValue: defaultOpen,
      onChange: onOpenChange,
    })
    const fold = useCollapsible({
      open: expanded,
      defaultOpen: defaultExpanded,
      onOpenChange: onExpandedChange,
    })
    const captureFocusTarget = useFocusAfterClose(rootRef, isOpen)

    const handleClose = useCallback(() => {
      captureFocusTarget()
      setOpen(false)
    }, [captureFocusTarget, setOpen])

    if (!isOpen) return null

    const close = resolveCloseOptions(closable)
    const collapse = resolveCollapseOptions(collapsible)
    const resolvedIcon =
      icon === undefined ? <BannerIcon variant={variant} /> : icon
    const hasIcon = isFilled(resolvedIcon)
    const hasTitle = isFilled(title)
    const hasDescription = isFilled(description)
    const hasAction = isFilled(action)
    const isActionBelow = hasAction && actionPlacement === 'bottom'
    const hasDetails = isFilled(details)
    const canCollapse =
      collapse !== null &&
      layout === 'stacked' &&
      (hasDetails
        ? hasTitle || hasDescription
        : hasTitle && (hasDescription || isActionBelow))
    const isCollapsed = canCollapse && !fold.isOpen
    const hasSeveralRows =
      canCollapse ||
      (hasTitle && hasDescription && layout === 'stacked') ||
      isActionBelow ||
      hasDetails ||
      (hasAction && actionDirection === 'vertical')
    const sideAlign = hasSeveralRows ? 'start' : 'center'

    const descriptionNode = hasDescription && (
      <div
        data-slot="description"
        className={cn(
          bannerStyles.description,
          descriptionColor(variant),
          classNames.description
        )}
      >
        {description}
      </div>
    )

    const actionBelowNode = isActionBelow && (
      <div
        data-slot="action"
        className={cn(
          bannerStyles.actionBottom({ direction: actionDirection }),
          classNames.action
        )}
      >
        {action}
      </div>
    )

    const renderFoldRegion = (children: ReactNode) => (
      <div
        id={fold.regionId}
        aria-hidden={isCollapsed || undefined}
        inert={isCollapsed || undefined}
        className={bannerStyles.foldRegion(!isCollapsed)}
      >
        <div className={bannerStyles.foldClip}>
          <div
            data-slot="details"
            className={cn(
              bannerStyles.details({
                spacing: hasDetails ? 'loose' : 'tight',
              }),
              hasDetails && [
                bannerStyles.description,
                descriptionColor(variant),
              ],
              classNames.details
            )}
          >
            {children}
          </div>
        </div>
      </div>
    )

    const renderBody = () => {
      if (hasDetails)
        return (
          <>
            {descriptionNode}
            {renderFoldRegion(details)}
            {actionBelowNode}
          </>
        )
      if (canCollapse)
        return renderFoldRegion(
          <>
            {descriptionNode}
            {actionBelowNode}
          </>
        )
      return (
        <>
          {descriptionNode}
          {actionBelowNode}
        </>
      )
    }

    return (
      <div
        {...rootProps}
        ref={rootRef}
        role={resolveBannerRole(variant, role)}
        className={cn(
          bannerStyles.root({ variant, rounded, fullWidth, align }),
          className
        )}
      >
        {hasIcon && (
          <div
            data-slot="icon"
            role={iconLabel ? 'img' : undefined}
            aria-label={iconLabel}
            aria-hidden={iconLabel ? undefined : true}
            className={cn(
              bannerStyles.icon({ align: sideAlign }),
              iconColor(variant),
              classNames.icon
            )}
          >
            {resolvedIcon}
          </div>
        )}

        <div
          data-slot="main"
          className={cn(bannerStyles.main({ align }), classNames.main)}
        >
          <div
            data-slot="content"
            className={cn(
              bannerStyles.content({ layout, align }),
              classNames.content
            )}
          >
            {hasTitle && (
              <div
                data-slot="title"
                className={cn(
                  bannerStyles.title({ truncate }),
                  classNames.title
                )}
                title={
                  truncate && typeof title === 'string' ? title : undefined
                }
              >
                {title}
              </div>
            )}
            {renderBody()}
          </div>

          {hasAction && !isActionBelow && (
            <div
              data-slot="action"
              className={cn(
                bannerStyles.action({
                  align: sideAlign,
                  direction: actionDirection,
                }),
                classNames.action
              )}
            >
              {action}
            </div>
          )}
        </div>

        {canCollapse && collapse && (
          <BannerIconButton
            slot="toggle"
            label={isCollapsed ? collapse.expandLabel : collapse.collapseLabel}
            tooltip={
              collapse.hasTooltip &&
              (isCollapsed ? collapse.expandLabel : collapse.collapseLabel)
            }
            icon={collapse.icon ?? <RiArrowDownSLine aria-hidden />}
            {...fold.triggerProps}
            className={cn(
              bannerStyles.toggle({
                align: sideAlign,
                expanded: !isCollapsed,
              }),
              classNames.toggle
            )}
          />
        )}

        {close && (
          <BannerIconButton
            slot="close"
            label={close.label}
            tooltip={close.tooltip}
            icon={close.icon ?? <RiCloseLine aria-hidden />}
            className={cn(
              bannerStyles.close({ align: sideAlign }),
              classNames.close
            )}
            onClick={handleClose}
          />
        )}
      </div>
    )
  }
)

Banner.displayName = 'Banner'
