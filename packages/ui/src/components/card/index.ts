import {
  CardComponent,
  CardContentSlot,
  CardMediaSlot,
  CardThumbnailSlot,
} from './Card'
import type { CardProps } from './Card'

export type {
  CardLinkComponent,
  CardMediaSlotProps,
  CardProps,
  CardSlot,
  CardTitleTag,
} from './Card'

export const Card = CardComponent as React.ForwardRefExoticComponent<
  CardProps & React.RefAttributes<HTMLDivElement>
> & {
  Thumbnail: typeof CardThumbnailSlot
  Content: typeof CardContentSlot
  Media: typeof CardMediaSlot
}

Card.Thumbnail = CardThumbnailSlot
Card.Content = CardContentSlot
Card.Media = CardMediaSlot
