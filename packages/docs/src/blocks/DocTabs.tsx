import React, { useId, useRef, useState } from 'react'
import { cn } from '@ui/utils/tailwind'

export interface DocTabProps {
  id: string
  label: React.ReactNode
  children: React.ReactNode
}

export const DocTab: React.FC<DocTabProps> = ({ children }) => <>{children}</>

DocTab.displayName = 'DocTab'

export interface DocTabsProps {
  children: React.ReactNode
  defaultTab?: string
  className?: string
}

export const DocTabs: React.FC<DocTabsProps> = ({
  children,
  defaultTab,
  className,
}) => {
  const parts = React.Children.toArray(children)
  const isTab = (
    child: React.ReactNode
  ): child is React.ReactElement<DocTabProps> =>
    React.isValidElement(child) && child.type === DocTab
  const tabs = parts.filter(isTab)
  const header = parts.filter(child => !isTab(child))
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.props.id)
  const baseId = useId()
  const listRef = useRef<HTMLDivElement>(null)

  const select = (id: string) => {
    setActive(id)
    listRef.current?.scrollIntoView({ block: 'nearest' })
  }

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = tabs.length - 1
    const next =
      event.key === 'ArrowRight'
        ? index === last
          ? 0
          : index + 1
        : event.key === 'ArrowLeft'
          ? index === 0
            ? last
            : index - 1
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : null
    if (next === null) return
    event.preventDefault()
    select(tabs[next].props.id)
    listRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus()
  }

  const current = tabs.find(tab => tab.props.id === active) ?? tabs[0]

  return (
    <div className={className}>
      <div className="@container flex gap-space-lg">
        <div className="min-w-0 max-w-[800px] flex-1">
          {header}
          <div
            ref={listRef}
            role="tablist"
            aria-orientation="horizontal"
            className="mb-space-xl mt-space-lg flex gap-space-lg border-b border-ds-default"
          >
            {tabs.map((tab, index) => {
              const selected = tab === current
              return (
                <button
                  key={tab.props.id}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${tab.props.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${tab.props.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(tab.props.id)}
                  onKeyDown={event => onKeyDown(event, index)}
                  className={cn(
                    '-mb-px cursor-pointer border-b-2 border-transparent px-0 pb-space-sm text-label-md font-semibold text-ds-subtle transition-colors hover:text-ds-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
                    selected && 'border-ds-selected text-ds-default'
                  )}
                >
                  {tab.props.label}
                </button>
              )
            })}
          </div>
        </div>
        <div aria-hidden className="w-[300px] shrink-0 @max-2xl:hidden" />
      </div>

      {current ? (
        <div
          key={current.props.id}
          role="tabpanel"
          id={`${baseId}-panel-${current.props.id}`}
          aria-labelledby={`${baseId}-tab-${current.props.id}`}
          className="[&_h2:first-child]:mt-space-md!"
        >
          {current}
        </div>
      ) : null}
    </div>
  )
}

DocTabs.displayName = 'DocTabs'
