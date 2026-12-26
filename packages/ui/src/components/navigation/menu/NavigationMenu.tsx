'use client'

import { Fragment, createContext, forwardRef, useContext, useId } from 'react'
import type React from 'react'
import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu'
import { FiArrowRight, FiChevronDown } from 'react-icons/fi'
import { cn } from '@/utils/tailwind'
import { styles } from './styles'
import { renderBadge } from './badge'
import { useFocusProxyFix } from './useFocusProxyFix'
import { isItemActive, itemValue } from './utils'
import type {
  NavigationMenuAlign,
  NavigationMenuCardDef,
  NavigationMenuClassNames,
  NavigationMenuColumns,
  NavigationMenuItemDef,
  NavigationMenuGroupDef,
  NavigationMenuLayout,
  NavigationMenuLinkComponent,
  NavigationMenuLinkDef,
  NavigationMenuVariant,
} from './types'

interface NavigationMenuContextValue {
  linkAs: NavigationMenuLinkComponent
  classNames: NavigationMenuClassNames
  mega: boolean
  fullWidth: boolean
}

const NavigationMenuContext = createContext<NavigationMenuContextValue>({
  linkAs: 'a',
  classNames: {},
  mega: false,
  fullWidth: false,
})

const useNavigationMenu = () => useContext(NavigationMenuContext)

const MegaContext = createContext(false)

export interface NavigationMenuProps extends Omit<
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>,
  'delayDuration' | 'skipDelayDuration'
> {
  items?: NavigationMenuItemDef[]
  linkAs?: NavigationMenuLinkComponent
  activeHref?: string
  isActive?: (item: NavigationMenuItemDef) => boolean
  renderItem?: (item: NavigationMenuCardDef, index: number) => React.ReactNode
  align?: NavigationMenuAlign
  layout?: NavigationMenuLayout
  fullWidth?: boolean
  variant?: NavigationMenuVariant
  openDelay?: number
  skipDelay?: number
  classNames?: NavigationMenuClassNames
}

export const NavigationMenuLink = forwardRef<
  HTMLAnchorElement,
  Omit<
    React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Link>,
    'href'
  > & { href?: string; active?: boolean }
>(({ className, active, href, asChild, children, ...props }, ref) => {
  const { linkAs: LinkAs, classNames } = useNavigationMenu()
  const classes = cn(styles.link, classNames.link, className)

  if (asChild || !href) {
    return (
      <NavigationMenuPrimitive.Link
        ref={ref}
        asChild={asChild}
        active={active}
        className={classes}
        {...props}
      >
        {children}
      </NavigationMenuPrimitive.Link>
    )
  }

  return (
    <NavigationMenuPrimitive.Link
      ref={ref}
      asChild
      active={active}
      className={classes}
      {...props}
    >
      <LinkAs href={href}>{children}</LinkAs>
    </NavigationMenuPrimitive.Link>
  )
})
NavigationMenuLink.displayName = 'NavigationMenuLink'

export const NavigationMenuItem = NavigationMenuPrimitive.Item

export const NavigationMenuTrigger = forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger> & {
    active?: boolean
    badge?: React.ReactNode
    icon?: React.ReactNode
  }
>(({ className, children, active, badge, icon, ...props }, ref) => {
  const { classNames } = useNavigationMenu()
  const triggerRef = useFocusProxyFix(ref)
  return (
    <NavigationMenuPrimitive.Trigger
      ref={triggerRef}
      data-active={active ? '' : undefined}
      className={cn(styles.trigger, classNames.trigger, className)}
      {...props}
    >
      {icon}
      {children}
      {renderBadge(badge)}
      <FiChevronDown aria-hidden className={styles.chevron} />
    </NavigationMenuPrimitive.Trigger>
  )
})
NavigationMenuTrigger.displayName = 'NavigationMenuTrigger'

export const NavigationMenuContent = forwardRef<
  HTMLDivElement,
  Omit<
    React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content>,
    'title'
  > & {
    title?: React.ReactNode
    description?: React.ReactNode
    footer?: React.ReactNode
    footerClassName?: string
    containerClassName?: string
  }
>(
  (
    {
      className,
      children,
      title,
      description,
      footer,
      footerClassName,
      containerClassName,
      ...props
    },
    ref
  ) => {
    const { classNames, mega, fullWidth } = useNavigationMenu()
    const body = (
      <>
        {title || description ? (
          <div className={cn(styles.header, classNames.header)}>
            {title ? <p className={styles.headerTitle}>{title}</p> : null}
            {description ? (
              <p className={styles.headerDescription}>{description}</p>
            ) : null}
          </div>
        ) : null}
        {children}
        {footer ? (
          <div
            className={cn(styles.footer, classNames.footer, footerClassName)}
          >
            {footer}
          </div>
        ) : null}
      </>
    )
    return (
      <NavigationMenuPrimitive.Content
        ref={ref}
        className={cn(
          styles.content({ fullWidth }),
          classNames.content,
          className
        )}
        {...props}
      >
        {mega ? (
          <div
            className={cn(
              styles.container,
              classNames.container,
              containerClassName
            )}
          >
            {body}
          </div>
        ) : (
          body
        )}
      </NavigationMenuPrimitive.Content>
    )
  }
)
NavigationMenuContent.displayName = 'NavigationMenuContent'

export const NavigationMenuGrid: React.FC<{
  columns?: NavigationMenuColumns
  className?: string
  children: React.ReactNode
}> = ({ columns = 3, className, children }) => {
  const { classNames, fullWidth } = useNavigationMenu()
  const inMega = useContext(MegaContext)
  return (
    <ul
      className={cn(
        styles.grid({ columns, fullWidth: fullWidth || inMega }),
        classNames.grid,
        className
      )}
    >
      {children}
    </ul>
  )
}

export const NavigationMenuMega: React.FC<{
  className?: string
  children: React.ReactNode
}> = ({ className, children }) => {
  const { fullWidth } = useNavigationMenu()
  return (
    <MegaContext.Provider value>
      <div className={cn(styles.mega({ fullWidth }), className)}>
        {children}
      </div>
    </MegaContext.Provider>
  )
}

export const NavigationMenuSection: React.FC<{
  title?: React.ReactNode
  className?: string
  children: React.ReactNode
}> = ({ title, className, children }) => {
  const { classNames } = useNavigationMenu()
  const id = useId()
  return (
    <section
      aria-labelledby={title ? id : undefined}
      className={cn(styles.section, classNames.section, className)}
    >
      {title ? (
        <p id={id} className={cn(styles.sectionTitle, classNames.sectionTitle)}>
          {title}
        </p>
      ) : null}
      {children}
    </section>
  )
}

export const NavigationMenuGroup: React.FC<{
  title: React.ReactNode
  className?: string
  children: React.ReactNode
}> = ({ title, className, children }) => {
  const { classNames } = useNavigationMenu()
  const id = useId()
  return (
    <li className={cn(styles.group, classNames.group, className)}>
      <p id={id} className={cn(styles.groupTitle, classNames.groupTitle)}>
        {title}
      </p>
      <ul aria-labelledby={id} className={styles.groupList}>
        {children}
      </ul>
    </li>
  )
}

export const NavigationMenuGroupLink: React.FC<
  Omit<NavigationMenuLinkDef, 'key'> & { active?: boolean; className?: string }
> = ({ title, href, description, icon, badge, active, className }) => {
  const { linkAs: LinkAs, classNames } = useNavigationMenu()
  const body = (
    <>
      <span className={styles.groupLinkTitle}>
        {icon ? <span className={styles.cardIcon}>{icon}</span> : null}
        <span className={styles.underline}>{title}</span>
        {renderBadge(badge)}
      </span>
      {description ? (
        <span className={styles.groupLinkDescription}>{description}</span>
      ) : null}
    </>
  )
  if (!href)
    return <li className={cn(styles.groupStatic, className)}>{body}</li>
  return (
    <li>
      <NavigationMenuPrimitive.Link
        asChild
        active={active}
        className={cn(styles.groupLink, classNames.groupLink, className)}
      >
        <LinkAs href={href}>{body}</LinkAs>
      </NavigationMenuPrimitive.Link>
    </li>
  )
}

export interface NavigationMenuCardProps {
  href?: string
  title: React.ReactNode
  description?: React.ReactNode
  preview?: React.ReactNode
  icon?: React.ReactNode
  badge?: React.ReactNode
  active?: boolean
  className?: string
  classNames?: Pick<
    NavigationMenuClassNames,
    'card' | 'preview' | 'cardTitle' | 'cardDescription'
  >
}

export const NavigationMenuCard: React.FC<NavigationMenuCardProps> = ({
  href,
  title,
  description,
  preview,
  icon,
  badge,
  active,
  className,
  classNames: own = {},
}) => {
  const { linkAs: LinkAs, classNames } = useNavigationMenu()
  const body = (
    <>
      {preview ? (
        <span
          aria-hidden
          className={cn(styles.preview, classNames.preview, own.preview)}
        >
          {preview}
        </span>
      ) : null}
      <span className={styles.cardBody}>
        <span className={styles.cardHeader}>
          {icon ? <span className={styles.cardIcon}>{icon}</span> : null}
          <span
            className={cn(
              styles.cardTitle,
              classNames.cardTitle,
              own.cardTitle
            )}
          >
            {title}
          </span>
          {renderBadge(badge)}
        </span>
        {description ? (
          <span
            className={cn(
              styles.cardDescription,
              classNames.cardDescription,
              own.cardDescription
            )}
          >
            {description}
          </span>
        ) : null}
      </span>
    </>
  )
  if (!href) return <li className={cn(styles.cardStatic, className)}>{body}</li>
  return (
    <li>
      <NavigationMenuPrimitive.Link
        asChild
        active={active}
        className={cn(styles.card, classNames.card, own.card, className)}
      >
        <LinkAs href={href}>{body}</LinkAs>
      </NavigationMenuPrimitive.Link>
    </li>
  )
}

export const NavigationMenuFooterLink: React.FC<{
  href?: string
  badge?: React.ReactNode
  children: React.ReactNode
  className?: string
}> = ({ href, badge, children, className }) => {
  const { linkAs: LinkAs } = useNavigationMenu()
  if (!href)
    return (
      <span className={cn(styles.footerStatic, className)}>
        {children}
        {renderBadge(badge)}
      </span>
    )
  return (
    <NavigationMenuPrimitive.Link
      asChild
      className={cn(styles.footerLink, className)}
    >
      <LinkAs href={href}>
        <span className={styles.underline}>{children}</span>
        <FiArrowRight aria-hidden className={styles.footerArrow} />
      </LinkAs>
    </NavigationMenuPrimitive.Link>
  )
}

const renderSection = (
  item: NavigationMenuItemDef,
  index: number,
  active: boolean,
  activeHref: string | undefined,
  renderItem: NavigationMenuProps['renderItem']
) => {
  const value = itemValue(item, index)
  const own = item.classNames ?? {}
  const hasPanel = Boolean(item.content || item.items?.length)

  if (!hasPanel) {
    return (
      <NavigationMenuItem key={value} value={value}>
        <NavigationMenuLink
          href={item.href ?? '#'}
          active={active}
          className={own.link}
        >
          {item.icon}
          {item.label}
          {renderBadge(item.badge)}
        </NavigationMenuLink>
      </NavigationMenuItem>
    )
  }

  const draw = item.renderItem ?? renderItem
  const cards = item.items?.length ? (
    <NavigationMenuGrid columns={item.columns} className={own.grid}>
      {item.items.map((card, cardIndex) =>
        draw ? (
          <Fragment key={card.key ?? card.href ?? cardIndex}>
            {draw(card, cardIndex)}
          </Fragment>
        ) : (
          <NavigationMenuCard
            key={card.key ?? card.href ?? cardIndex}
            {...card}
            active={Boolean(card.href) && card.href === activeHref}
            classNames={own}
          />
        )
      )}
    </NavigationMenuGrid>
  ) : null
  const footerLink = item.footer ? (
    <NavigationMenuFooterLink href={item.footer.href} badge={item.footer.badge}>
      {item.footer.label}
    </NavigationMenuFooterLink>
  ) : null
  const grouped = Boolean(item.groups?.length) && !item.content

  return (
    <NavigationMenuItem key={value} value={value}>
      <NavigationMenuTrigger
        active={active}
        badge={item.badge}
        icon={item.icon}
        className={own.trigger}
      >
        {item.label}
      </NavigationMenuTrigger>
      <NavigationMenuContent
        className={own.content}
        containerClassName={own.container}
        footerClassName={own.footer}
        title={grouped ? undefined : item.title}
        description={grouped ? undefined : item.description}
        footer={grouped ? undefined : (footerLink ?? undefined)}
      >
        {item.content ??
          (grouped ? (
            <NavigationMenuMega>
              <NavigationMenuSection
                title={item.groupsTitle ?? item.title}
                className={own.section}
              >
                <ul className={styles.groups}>
                  {item.groups?.map(
                    (group: NavigationMenuGroupDef, groupIndex) => (
                      <NavigationMenuGroup
                        key={group.key ?? groupIndex}
                        title={group.title}
                        className={own.group}
                      >
                        {group.items.map((link, linkIndex) => (
                          <NavigationMenuGroupLink
                            key={link.key ?? link.href ?? linkIndex}
                            {...link}
                            active={
                              Boolean(link.href) && link.href === activeHref
                            }
                            className={own.groupLink}
                          />
                        ))}
                      </NavigationMenuGroup>
                    )
                  )}
                </ul>
                {footerLink ? (
                  <div className={styles.viewAll}>{footerLink}</div>
                ) : null}
              </NavigationMenuSection>
              {cards ? (
                <NavigationMenuSection
                  title={item.itemsTitle}
                  className={own.section}
                >
                  {cards}
                </NavigationMenuSection>
              ) : null}
            </NavigationMenuMega>
          ) : (
            cards
          ))}
      </NavigationMenuContent>
    </NavigationMenuItem>
  )
}

export const NavigationMenu = forwardRef<HTMLElement, NavigationMenuProps>(
  (
    {
      items,
      linkAs = 'a',
      activeHref,
      isActive,
      renderItem,
      align = 'start',
      layout = 'dropdown',
      fullWidth: fullWidthProp,
      variant = 'outlined',
      openDelay = 150,
      skipDelay = 300,
      classNames = {},
      className,
      children,
      ...props
    },
    ref
  ) => {
    const mega = layout === 'mega'
    const fullWidth = fullWidthProp ?? mega
    return (
      <NavigationMenuContext.Provider
        value={{ linkAs, classNames, mega, fullWidth }}
      >
        <NavigationMenuPrimitive.Root
          ref={ref}
          delayDuration={openDelay}
          skipDelayDuration={skipDelay}
          data-layout={layout}
          className={cn(styles.root({ fullWidth }), classNames.root, className)}
          {...props}
        >
          <NavigationMenuPrimitive.List
            className={cn(styles.list, classNames.list)}
          >
            {items
              ? items.map((item, index) =>
                  renderSection(
                    item,
                    index,
                    isActive ? isActive(item) : isItemActive(item, activeHref),
                    activeHref,
                    renderItem
                  )
                )
              : children}
          </NavigationMenuPrimitive.List>
          <div className={styles.viewportPosition({ align, fullWidth })}>
            <NavigationMenuPrimitive.Viewport
              className={cn(
                styles.viewport({ variant, fullWidth }),
                classNames.viewport
              )}
            />
          </div>
        </NavigationMenuPrimitive.Root>
      </NavigationMenuContext.Provider>
    )
  }
)
NavigationMenu.displayName = 'NavigationMenu'
