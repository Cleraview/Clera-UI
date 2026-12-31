import { cva } from 'class-variance-authority'
import { elementRadius } from '@/components/_core/element-config'

const MEDIA_FILL =
  '[:where(&>img,&>video,&>iframe,&>picture,&>picture>img)]:block [:where(&>img,&>video,&>iframe,&>picture,&>picture>img)]:size-full'

export const aspectRatioStyles = cva(
  ['relative w-full overflow-hidden', MEDIA_FILL],
  {
    variants: {
      ratio: {
        square: 'aspect-square',
        video: 'aspect-video',
        photo: 'aspect-[4/3]',
        portrait: 'aspect-[3/4]',
        wide: 'aspect-[21/9]',
        custom: 'aspect-(--ds-aspect-ratio)',
      },
      fit: {
        cover: '[:where(&>img,&>video,&>picture>img)]:object-cover',
        contain: '[:where(&>img,&>video,&>picture>img)]:object-contain',
      },
      rounded: elementRadius,
      shape: {
        rectangle: '',
        circle: 'aspect-square rounded-full',
        ellipse: 'rounded-[50%]',
      },
    },
  }
)
