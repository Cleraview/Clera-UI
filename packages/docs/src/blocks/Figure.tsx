import React from 'react'
import { cn } from '@ui/utils/tailwind'

export interface FigureProps {
  src: string
  alt: string
  caption?: React.ReactNode
  className?: string
}

export const Figure: React.FC<FigureProps> = ({
  src,
  alt,
  caption,
  className,
}) => (
  <figure
    data-figure=""
    className={cn(
      'sb-unstyled my-space-lg! flex flex-col gap-space-sm',
      className
    )}
  >
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="block h-auto w-full rounded-xl border border-ds-default"
    />
    {caption ? (
      <figcaption className="text-ds-body-md text-ds-subtle">
        {caption}
      </figcaption>
    ) : null}
  </figure>
)

Figure.displayName = 'Figure'
