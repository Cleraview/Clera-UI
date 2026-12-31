import { forwardRef, Fragment, useId, type PropsWithChildren } from 'react'
import Link from 'next/link'
import Image, { StaticImageData } from 'next/image'
import { type VariantProps } from 'class-variance-authority'
import { Badge, BadgeProps } from '../badge'
import { cn } from '@/utils/tailwind'
import { focusRing } from '@/components/_core/focus'
import { extractSlots } from '@/utils/slots'
import { styles, textHeadingSizeMap, textSizeMap } from './styles'

export { textHeadingSizeMap, textSizeMap }

type TextHeadingSizeMap = typeof textHeadingSizeMap
type TextSizeMap = typeof textSizeMap
type TextHeadingSizeKeys = keyof TextHeadingSizeMap
type TextSizeKeys = keyof TextSizeMap

type TextSizes = 'description' | 'footerAction'
export type CardTitleTag = 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
type ExcludeVariants = 'titleSize' | 'descriptionSize' | 'footerActionSize'
export type CardLinkComponent = React.ElementType<{
  href: string
  className?: string
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
}>

export type CardSlot =
  | 'media'
  | 'thumbnail'
  | 'badge'
  | 'title'
  | 'description'
  | 'extended'
  | 'content'
  | 'meta'
  | 'metaLink'

export interface CardProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>,
    Omit<VariantProps<typeof styles.card>, ExcludeVariants> {
  title?: React.ReactNode
  titleAs?: CardTitleTag
  description?: React.ReactNode
  thumbnail?: StaticImageData
  thumbnailMeta?: string
  thumbnailSize?: Pick<StaticImageData, 'width' | 'height'>
  link?: string | null
  linkAs?: CardLinkComponent
  linkLabel?: string
  metaItems?: string[]
  badge?: Pick<BadgeProps, 'size' | 'variant'> & {
    label: string
    spacing?: 'xs' | 'sm' | 'md' | 'lg'
  }
  textSize?: Partial<{
    [key in TextSizes]: TextSizeKeys
  }> & {
    title: TextHeadingSizeKeys
  }
  titleSpacing?: 'xs' | 'sm' | 'md' | 'lg'
  contentSpacing?: 'xs' | 'sm' | 'md' | 'lg'
  extended?: React.ReactNode
  footer?: React.ReactNode
  metaLinkLabel?: string
  classNames?: Partial<Record<CardSlot, string>>
}

export const CardComponent = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      roundedSize = 'md',
      padding = 'sm',
      shadow = 'none',
      bordered = false,
      titleSpacing = 'sm',
      paddingAxis = 'y',
      contentSpacing = 'sm',
      title,
      titleAs: TitleTag = 'h3',
      textSize,
      description,
      extended,
      thumbnail,
      thumbnailMeta,
      thumbnailSize,
      thunmbnailRoundedSize,
      badge,
      link,
      linkAs: LinkAs = Link,
      linkLabel,
      metaItems,
      footer,
      metaLinkLabel,
      classNames,
      children,
      ...props
    },
    ref
  ) => {
    const { slots } = extractSlots(children, {
      Content: CardContentSlot as React.FC,
      Thumbnail: CardThumbnailSlot as React.FC,
      Media: CardMediaSlot as React.FC,
    })

    const titleId = useId()
    const descriptionId = useId()
    const titleIsText = typeof title === 'string'
    const mediaRounded = shadow !== 'none' ? thunmbnailRoundedSize : roundedSize
    const hasMetaItems = Boolean(metaItems?.length)
    const hasThumbnail = Boolean(slots.Thumbnail || slots.Media || thumbnail)
    const hasHeading = Boolean(badge?.label || title || description || extended)

    const {
      title: titleSize = 'md',
      footerAction: footerActionSize = 'md',
      description: descriptionSize = 'md',
    } = textSize ?? {}

    return (
      <div
        ref={ref}
        className={cn(
          styles.root,
          styles.card({ roundedSize, shadow, bordered }),
          link && styles.linked,
          !hasThumbnail &&
            padding &&
            styles.card({ padding, paddingAxis: 'all' }),
          className
        )}
        {...props}
      >
        {link && (
          <LinkAs
            href={link}
            aria-label={linkLabel}
            aria-labelledby={!linkLabel && titleIsText ? titleId : undefined}
            aria-describedby={description ? descriptionId : undefined}
            className={cn(styles.link, focusRing, styles.linkFocus)}
          />
        )}

        {slots.Media ? (
          <div
            data-slot="media"
            aria-hidden={slots.Media.props.decorative ? true : undefined}
            inert={slots.Media.props.decorative ? true : undefined}
            className={cn(
              styles.media({
                decorative: Boolean(slots.Media.props.decorative),
              }),
              styles.card({ roundedSize: mediaRounded }),
              classNames?.media,
              slots.Media.props.className as string | undefined
            )}
          >
            {slots.Media.children}
          </div>
        ) : slots.Thumbnail ? (
          slots.Thumbnail.children
        ) : (
          thumbnail && (
            <CardThumbnailSlot
              src={thumbnail}
              alt={thumbnailMeta ?? ''}
              roundedSize={mediaRounded}
              className={classNames?.thumbnail}
              {...thumbnailSize}
            />
          )
        )}

        {slots.Content && !hasHeading ? (
          <div
            data-slot="content"
            className={cn(
              thumbnail && styles.card({ padding, paddingAxis }),
              classNames?.content,
              slots.Content.props?.className as string
            )}
          >
            {slots.Content.children}
          </div>
        ) : (
          <div
            className={cn(
              styles.contentWrapper,
              hasThumbnail && styles.card({ padding, paddingAxis })
            )}
          >
            <div
              className={cn(
                styles.contentInner,
                styles.contentSpacingMap[
                  contentSpacing as keyof typeof styles.contentSpacingMap
                ]
              )}
            >
              {badge?.label && (
                <Badge
                  data-slot="badge"
                  size={badge.size}
                  variant={badge.variant ?? 'ghost'}
                  className={cn(
                    styles.badgeInline,
                    badge.variant === 'ghost' && styles.badgeOverride,
                    classNames?.badge
                  )}
                >
                  {badge.label}
                </Badge>
              )}

              {(title || description) && (
                <div
                  className={cn(
                    styles.titleSpacingMap[
                      titleSpacing as keyof typeof styles.titleSpacingMap
                    ]
                  )}
                >
                  {title &&
                    (titleIsText ? (
                      <TitleTag
                        id={titleId}
                        data-slot="title"
                        className={cn(
                          styles.card({ titleSize }),
                          styles.title,
                          classNames?.title
                        )}
                      >
                        {title}
                      </TitleTag>
                    ) : (
                      title
                    ))}

                  {description &&
                    (typeof description === 'string' ? (
                      <p
                        id={descriptionId}
                        data-slot="description"
                        className={cn(
                          styles.card({ descriptionSize }),
                          styles.description,
                          classNames?.description
                        )}
                      >
                        {description}
                      </p>
                    ) : (
                      <div
                        id={descriptionId}
                        data-slot="description"
                        className={cn(
                          styles.card({ descriptionSize }),
                          styles.description,
                          classNames?.description
                        )}
                      >
                        {description}
                      </div>
                    ))}
                </div>
              )}

              {extended && (
                <div
                  data-slot="extended"
                  className={cn(styles.extended, classNames?.extended)}
                >
                  {extended}
                </div>
              )}
            </div>

            {slots.Content && (
              <div
                data-slot="content"
                className={cn(
                  classNames?.content,
                  slots.Content.props?.className as string
                )}
              >
                {slots.Content.children}
              </div>
            )}

            {(hasMetaItems || metaLinkLabel) && (
              <div className={styles.footerContainer}>
                <div
                  className={cn(
                    styles.card({ footerActionSize }),
                    styles.footerActionWrapper({
                      footerActionSize,
                      hasFooterAction: Boolean(metaLinkLabel && hasMetaItems),
                    })
                  )}
                >
                  {hasMetaItems && (
                    <div
                      data-slot="meta"
                      className={cn(
                        styles.metaItemsContainer,
                        classNames?.meta
                      )}
                    >
                      {metaItems?.map((item, index) => (
                        <Fragment key={index}>
                          <p>{item}</p>
                          {index !== metaItems.length - 1 && (
                            <span aria-hidden>|</span>
                          )}
                        </Fragment>
                      ))}
                    </div>
                  )}

                  {metaLinkLabel && (
                    <div className={styles.footerActionLabelWrapper}>
                      <p
                        data-slot="metaLink"
                        className={cn(
                          styles.footerActionLabel,
                          classNames?.metaLink
                        )}
                      >
                        {metaLinkLabel}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {footer && footer}
          </div>
        )}
      </div>
    )
  }
)

export const CardContentSlot: React.FC<
  PropsWithChildren<{ className?: string }>
> = ({ children }) => {
  return <>{children}</>
}

export interface CardMediaSlotProps {
  decorative?: boolean
  className?: string
  children?: React.ReactNode
}

export const CardMediaSlot: React.FC<CardMediaSlotProps> = ({ children }) => (
  <>{children}</>
)

type CardThumbnailSlotProps = Pick<CardProps, 'roundedSize'> & {
  src: StaticImageData
  alt: string
  width?: StaticImageData['width']
  height?: StaticImageData['height']
  className?: string
}

export const CardThumbnailSlot: React.FC<CardThumbnailSlotProps> = ({
  roundedSize,
  className,
  ...imageProps
}) => (
  <div
    data-slot="thumbnail"
    className={cn(
      styles.thumbnailWrapper,
      styles.card({ roundedSize }),
      className
    )}
  >
    <Image className={styles.thumbnailImage} {...imageProps} />
  </div>
)

CardComponent.displayName = 'CardComponent'
