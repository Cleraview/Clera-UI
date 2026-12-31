import CliffAtSunset from '@/assets/images/nature/cliff-at-sunset.jpg'
import GreenValley from '@/assets/images/nature/green-valley.jpg'
import MountainMeadow from '@/assets/images/nature/mountain-meadow.jpg'
import SnowyMountains from '@/assets/images/nature/snowy-mountains.jpg'
import Waterfall from '@/assets/images/nature/waterfall.jpg'
import { AspectRatio } from '@/components/aspect-ratio'

const ARTICLES = [
  {
    title: 'Three days in the valley',
    image: GreenValley,
    alt: 'A river running through a green valley',
  },
  {
    title: 'Finding the waterfall',
    image: Waterfall,
    alt: 'A waterfall behind grey rocks',
  },
  {
    title: 'Camping in the meadow',
    image: MountainMeadow,
    alt: 'A meadow below a mountain',
  },
]

export function ArticleGridScene() {
  return (
    <div className="mx-auto grid max-w-2xl grid-cols-1 gap-space-md sm:grid-cols-3">
      {ARTICLES.map(article => (
        <div key={article.title} className="flex flex-col gap-space-xs">
          <AspectRatio ratio="photo" rounded="md">
            <img src={article.image.src} alt={article.alt} />
          </AspectRatio>
          <span className="text-ds-label-md font-semibold text-ds-default">
            {article.title}
          </span>
        </div>
      ))}
    </div>
  )
}

export function CoverPhotoPreview() {
  return (
    <AspectRatio ratio="wide" rounded="md" className="max-w-80">
      <img src={SnowyMountains.src} alt="Snowy mountains under a blue sky" />
    </AspectRatio>
  )
}

export function StretchedPhotoPreview() {
  return (
    <AspectRatio ratio="wide" rounded="md" className="max-w-80">
      <img
        src={SnowyMountains.src}
        alt="Snowy mountains under a blue sky, stretched"
        className="object-fill"
      />
    </AspectRatio>
  )
}

export function WholePhotoPreview() {
  return (
    <AspectRatio
      ratio="square"
      fit="contain"
      rounded="md"
      className="max-w-52 bg-ds-neutral"
    >
      <img
        src={CliffAtSunset.src}
        alt="Someone looking at the sea from a cliff at sunset"
      />
    </AspectRatio>
  )
}

export function CroppedPhotoPreview() {
  return (
    <AspectRatio ratio="square" rounded="md" className="max-w-52 bg-ds-neutral">
      <img
        src={CliffAtSunset.src}
        alt="The sea at sunset, with the person cut off"
      />
    </AspectRatio>
  )
}
