'use client'

import { forwardRef, useEffect, useId, useMemo } from 'react'
import { FiChevronDown, FiChevronRight } from 'react-icons/fi'
import { cn } from '@/utils/tailwind/tailwind'
import { useControllableState } from '@/hooks/utilities/use-controllable-state'
import { styles } from './styles'
import { findTrail, normalizeHref } from './utils'

export interface TreeNavItem {
  id: string
  label: React.ReactNode
  href?: string
  badge?: React.ReactNode
  disabled?: boolean
  children?: TreeNavItem[]
}

export interface TreeNavSection {
  id: string
  label?: string
  collapsible?: boolean
  items: TreeNavItem[]
}

export interface TreeNavLinkProps {
  href: string
  className: string
  children: React.ReactNode
  'aria-current'?: 'page'
  onClick?: () => void
}

export interface TreeNavProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  'children'
> {
  sections: TreeNavSection[]
  currentHref?: string
  expanded?: string[]
  defaultExpanded?: string[]
  onExpandedChange?: (expanded: string[]) => void
  disabledHint?: string
  renderLink?: (item: TreeNavItem, props: TreeNavLinkProps) => React.ReactNode
}

const INDENT = 12
const BASE_PADDING = 4

const defaultLink = (_item: TreeNavItem, props: TreeNavLinkProps) => (
  <a {...props} />
)

const labelText = (label: React.ReactNode) =>
  typeof label === 'string' || typeof label === 'number' ? String(label) : ''

interface ItemContext {
  current?: string
  open: Set<string>
  toggle: (id: string) => void
  expand: (id: string) => void
  renderLink: NonNullable<TreeNavProps['renderLink']>
  disabledHint: string
  baseId: string
}

const TreeNavRow: React.FC<{
  item: TreeNavItem
  depth: number
  context: ItemContext
}> = ({ item, depth, context }) => {
  const { current, open, toggle, expand, renderLink, disabledHint, baseId } =
    context
  const hasChildren = Boolean(item.children?.length)
  const expanded = hasChildren && open.has(item.id)
  const active =
    Boolean(item.href && current) &&
    normalizeHref(item.href!) === normalizeHref(current!)
  const listId = `${baseId}-${item.id}`
  const name = labelText(item.label)

  const content = (
    <>
      <span className={styles.label}>{item.label}</span>
      {item.badge && <span className={styles.badge}>{item.badge}</span>}
    </>
  )

  const hint = item.disabled ? (
    <span className="sr-only">{` (${disabledHint})`}</span>
  ) : null
  const chevron = (
    <FiChevronRight
      aria-hidden
      className={cn(styles.toggleIcon, expanded && 'rotate-90')}
    />
  )
  const linked = Boolean(item.href && !item.disabled)

  const row = (() => {
    if (hasChildren && !linked)
      return (
        <button
          type="button"
          className={styles.branchButton({ disabled: Boolean(item.disabled) })}
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => toggle(item.id)}
        >
          <span aria-hidden className={styles.toggleSlot}>
            {chevron}
          </span>
          {content}
          {hint}
        </button>
      )

    const toggleButton = hasChildren ? (
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={expanded}
        aria-controls={listId}
        aria-label={`${expanded ? 'Hide' : 'Show'} ${name} pages`}
        onClick={() => toggle(item.id)}
      >
        {chevron}
      </button>
    ) : (
      <span aria-hidden className={styles.spacer} />
    )

    const body = linked ? (
      renderLink(item, {
        href: item.href!,
        className: styles.link,
        'aria-current': active ? 'page' : undefined,
        onClick: hasChildren ? () => expand(item.id) : undefined,
        children: content,
      })
    ) : (
      <span className={styles.disabled}>
        {content}
        {hint}
      </span>
    )

    return (
      <>
        {toggleButton}
        {body}
      </>
    )
  })()

  return (
    <li>
      <div
        className={styles.row({ active })}
        style={{ paddingInlineStart: BASE_PADDING + depth * INDENT }}
      >
        {row}
      </div>
      {hasChildren && (
        <ul id={listId} hidden={!expanded} className={styles.list}>
          {item.children!.map(child => (
            <TreeNavRow
              key={child.id}
              item={child}
              depth={depth + 1}
              context={context}
            />
          ))}
        </ul>
      )}
    </li>
  )
}

export const TreeNav = forwardRef<HTMLElement, TreeNavProps>(
  (
    {
      sections,
      currentHref,
      expanded: expandedProp,
      defaultExpanded,
      onExpandedChange,
      disabledHint = 'coming soon',
      renderLink = defaultLink,
      className,
      'aria-label': ariaLabel = 'Pages',
      ...props
    },
    ref
  ) => {
    const baseId = useId()
    const allItems = useMemo(
      () => sections.flatMap(section => section.items),
      [sections]
    )
    const trail = useMemo(
      () => findTrail(allItems, currentHref),
      [allItems, currentHref]
    )
    const activeSection = useMemo(
      () =>
        sections.find(section => findTrail(section.items, currentHref).length)
          ?.id,
      [sections, currentHref]
    )

    const [expanded, setExpanded] = useControllableState<string[]>({
      value: expandedProp,
      defaultValue: defaultExpanded ?? [
        ...sections.map(section => section.id),
        ...trail.slice(0, -1),
      ],
      onChange: onExpandedChange,
    })

    useEffect(() => {
      const needed = [
        ...(activeSection ? [activeSection] : []),
        ...trail.slice(0, -1),
      ]
      setExpanded(previous =>
        needed.every(id => previous.includes(id))
          ? previous
          : [...new Set([...previous, ...needed])]
      )
    }, [trail, activeSection, setExpanded])

    const open = useMemo(() => new Set(expanded), [expanded])
    const toggle = (id: string) =>
      setExpanded(previous =>
        previous.includes(id)
          ? previous.filter(entry => entry !== id)
          : [...previous, id]
      )

    const expand = (id: string) =>
      setExpanded(previous =>
        previous.includes(id) ? previous : [...previous, id]
      )

    const context: ItemContext = {
      current: currentHref,
      open,
      toggle,
      expand,
      renderLink,
      disabledHint,
      baseId,
    }

    return (
      <nav
        ref={ref}
        aria-label={ariaLabel}
        className={cn(styles.root, className)}
        {...props}
      >
        {sections.map(section => {
          const sectionOpen = !section.collapsible || open.has(section.id)
          const listId = `${baseId}-section-${section.id}`
          return (
            <div key={section.id} className={styles.section}>
              {section.label &&
                (section.collapsible ? (
                  <h2 className={styles.sectionHeading}>
                    <button
                      type="button"
                      className={styles.sectionToggle}
                      aria-expanded={sectionOpen}
                      aria-controls={listId}
                      onClick={() => toggle(section.id)}
                    >
                      {section.label}
                      <FiChevronDown
                        aria-hidden
                        className={cn(
                          styles.sectionIcon,
                          !sectionOpen && '-rotate-90'
                        )}
                      />
                    </button>
                  </h2>
                ) : (
                  <h2
                    className={cn(styles.sectionHeading, styles.sectionLabel)}
                  >
                    {section.label}
                  </h2>
                ))}
              <ul id={listId} hidden={!sectionOpen} className={styles.list}>
                {section.items.map(item => (
                  <TreeNavRow
                    key={item.id}
                    item={item}
                    depth={0}
                    context={context}
                  />
                ))}
              </ul>
            </div>
          )
        })}
      </nav>
    )
  }
)

TreeNav.displayName = 'TreeNav'
