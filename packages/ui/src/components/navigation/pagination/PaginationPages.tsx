'use client'

import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { GoChevronLeft, GoChevronRight } from 'react-icons/go'
import { LuChevronsLeft, LuChevronsRight } from 'react-icons/lu'
import { usePaginationState } from './PaginationProvider'
import {
  PageControl,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationRoot,
  type PaginationAccentProps,
  type PaginationLook,
} from './primitives'
import {
  styles,
  type PaginationShape,
  type PaginationSize,
  type PaginationVariant,
} from './styles'
import { usePaginationRange } from './usePaginationRange'

export type PaginationNavigation = 'label' | 'icon' | 'none'

export interface PaginationPageState {
  active: boolean
  disabled: boolean
}

export interface PaginationLookProps extends PaginationAccentProps {
  size?: PaginationSize
  variant?: PaginationVariant
  shape?: PaginationShape
  navigation?: PaginationNavigation
  showFirstLast?: boolean
  showPages?: boolean
  showPrevious?: boolean
  showNext?: boolean
  previousLabel?: ReactNode
  nextLabel?: ReactNode
  firstLabel?: ReactNode
  lastLabel?: ReactNode
  previousIcon?: ReactNode
  nextIcon?: ReactNode
  firstIcon?: ReactNode
  lastIcon?: ReactNode
  renderPage?: (page: number, state: PaginationPageState) => ReactNode
}

export type PaginationPagesProps = PaginationLookProps &
  Omit<ComponentPropsWithoutRef<'nav'>, 'color'>

type Step = {
  key: string
  target: number
  disabled: boolean
  ariaLabel: string
  label: ReactNode
  icon: ReactNode
  trailing?: boolean
}

export const PaginationPages = ({
  size: sizeProp,
  variant = 'ghost',
  shape = 'rounded',
  navigation = 'label',
  showFirstLast = false,
  showPages = true,
  showPrevious = true,
  showNext = true,
  previousLabel = 'Previous',
  nextLabel = 'Next',
  firstLabel = 'First',
  lastLabel = 'Last',
  previousIcon,
  nextIcon,
  firstIcon,
  lastIcon,
  renderPage,
  color,
  accentColor,
  accentForegroundColor,
  ...props
}: PaginationPagesProps) => {
  const state = usePaginationState('PaginationPages')
  const size = sizeProp ?? state.size
  const look: PaginationLook = { size, variant, shape }
  const items = usePaginationRange(
    state.pageCount,
    state.page,
    state.siblingCount
  )
  const iconClass = styles.icon[size]
  const atStart = state.page <= 1
  const atEnd = state.page >= state.pageCount

  const leading: Step[] = !showPrevious
    ? []
    : [
        ...(showFirstLast
          ? [
              {
                key: 'first',
                target: 1,
                disabled: state.disabled || atStart,
                ariaLabel: 'Go to first page',
                label: firstLabel,
                icon: firstIcon ?? <LuChevronsLeft className={iconClass} />,
              },
            ]
          : []),
        {
          key: 'previous',
          target: state.page - 1,
          disabled: state.disabled || atStart,
          ariaLabel: 'Go to previous page',
          label: previousLabel,
          icon: previousIcon ?? <GoChevronLeft className={iconClass} />,
        },
      ]

  const trailing: Step[] = !showNext
    ? []
    : [
        {
          key: 'next',
          target: state.page + 1,
          disabled: state.disabled || atEnd,
          ariaLabel: 'Go to next page',
          label: nextLabel,
          icon: nextIcon ?? <GoChevronRight className={iconClass} />,
          trailing: true,
        },
        ...(showFirstLast
          ? [
              {
                key: 'last',
                target: state.pageCount,
                disabled: state.disabled || atEnd,
                ariaLabel: 'Go to last page',
                label: lastLabel,
                icon: lastIcon ?? <LuChevronsRight className={iconClass} />,
                trailing: true,
              },
            ]
          : []),
      ]

  const stepName = (step: Step) => {
    if (navigation === 'icon' || typeof step.label !== 'string')
      return step.ariaLabel
    const shown = step.label.trim().toLowerCase()
    return step.ariaLabel.toLowerCase().includes(shown)
      ? step.ariaLabel
      : undefined
  }

  const renderStep = (step: Step) => (
    <PaginationItem key={step.key}>
      <PageControl
        target={step.target}
        look={look}
        disabled={step.disabled}
        page={navigation === 'icon'}
        label={stepName(step)}
      >
        {navigation === 'icon' ? (
          step.icon
        ) : step.trailing ? (
          <>
            <span>{step.label}</span>
            {step.icon}
          </>
        ) : (
          <>
            {step.icon}
            <span>{step.label}</span>
          </>
        )}
      </PageControl>
    </PaginationItem>
  )

  return (
    <PaginationRoot
      color={color}
      accentColor={accentColor}
      accentForegroundColor={accentForegroundColor}
      aria-disabled={state.disabled || undefined}
      {...props}
    >
      <PaginationContent>
        {navigation !== 'none' && leading.map(renderStep)}

        {showPages &&
          items.map((item, index) =>
            item === 'ellipsis' ? (
              <PaginationItem key={`ellipsis-${index}`}>
                <PaginationEllipsis size={size} disabled={state.disabled} />
              </PaginationItem>
            ) : (
              <PaginationItem key={item}>
                <PageControl
                  target={item}
                  look={look}
                  active={item === state.page}
                  disabled={state.disabled}
                  label={`Page ${item}`}
                >
                  {renderPage
                    ? renderPage(item, {
                        active: item === state.page,
                        disabled: state.disabled,
                      })
                    : item}
                </PageControl>
              </PaginationItem>
            )
          )}

        {navigation !== 'none' && trailing.map(renderStep)}
      </PaginationContent>
    </PaginationRoot>
  )
}

export type PaginationNavProps = PaginationPagesProps

export const PaginationNav = ({
  navigation = 'icon',
  showFirstLast = true,
  ...props
}: PaginationNavProps) => (
  <PaginationPages
    navigation={navigation}
    showFirstLast={showFirstLast}
    showPages={false}
    {...props}
  />
)
