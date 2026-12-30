import { FiChevronLeft, FiChevronRight, FiDownload, FiX } from 'react-icons/fi'
import { photos } from '@/components/_core/__stories__/samplePeople'

const gallery = [photos.collaboration, photos.teamSharing, photos.catchUp]

function Viewer({ caption = true }: { caption?: boolean }) {
  return (
    <div className="flex w-full flex-col gap-space-sm rounded-md bg-ds-scrim-bold p-space-md text-ds-on-scrim">
      <div className="flex items-center justify-between text-ds-body-sm">
        <span>2 / 3</span>
        <span className="flex gap-space-md">
          <FiDownload aria-hidden />
          <FiX aria-hidden />
        </span>
      </div>
      <div className="flex items-center gap-space-sm">
        <FiChevronLeft aria-hidden className="shrink-0" />
        <img
          src={gallery[1]}
          alt=""
          className="h-40 min-w-0 flex-1 rounded-sm object-cover"
        />
        <FiChevronRight aria-hidden className="shrink-0" />
      </div>
      {caption ? (
        <span className="text-center text-ds-body-sm">
          Planning day with the design team
        </span>
      ) : null}
      <div className="flex justify-center gap-space-xs">
        {gallery.map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`h-8 w-12 rounded-sm object-cover ${index === 1 ? '' : 'opacity-60'}`}
          />
        ))}
      </div>
    </div>
  )
}

export function GalleryScene() {
  return (
    <div className="mx-auto grid max-w-2xl grid-cols-2 items-center gap-space-lg">
      <div className="grid grid-cols-3 gap-space-xs">
        {gallery.map(src => (
          <img
            key={src}
            src={src}
            alt=""
            className="aspect-square rounded-sm object-cover"
          />
        ))}
      </div>
      <Viewer />
    </div>
  )
}

export function OpenFromThumbnailPreview() {
  return (
    <div className="grid w-full grid-cols-3 gap-space-xs">
      {gallery.map(src => (
        <img
          key={src}
          src={src}
          alt=""
          className="aspect-square rounded-sm object-cover"
        />
      ))}
    </div>
  )
}

export function NewTabPreview() {
  return (
    <div className="flex w-full flex-col gap-space-xs text-ds-body-sm text-ds-default">
      {['IMG_2041.jpg', 'IMG_2042.jpg', 'IMG_2043.jpg'].map(name => (
        <span key={name} className="text-ds-link underline">
          {name}
        </span>
      ))}
    </div>
  )
}

export function CaptionedPreview() {
  return <Viewer />
}

export function UncaptionedPreview() {
  return <Viewer caption={false} />
}
