import React, { useRef } from 'react'
import { cn } from '@ui/utils/tailwind'
import { usePartMarks } from './_hooks/usePartMarks'
import type { AnatomyProps } from './types'

export const Anatomy: React.FC<AnatomyProps> = ({
  parts,
  children,
  caption,
  className,
}) => {
  const stageRef = useRef<HTMLDivElement>(null)
  const marks = usePartMarks(stageRef, parts)

  return (
    <figure
      data-anatomy=""
      className={cn(
        'sb-unstyled my-space-lg! flex flex-col gap-space-md',
        className
      )}
    >
      <div
        role="group"
        aria-label="Picture of the parts"
        tabIndex={0}
        className="ds-scrollbar-thin overflow-x-auto rounded-lg border border-ds-default bg-ds-elevation-surface-sunken focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)"
      >
        <div
          ref={stageRef}
          inert
          aria-hidden
          className="relative min-w-2xl px-space-lg pt-space-2xl pb-28"
        >
          <div className="flex justify-center">{children}</div>
          {marks.map(({ slot, left, row }) => (
            <span
              key={slot}
              data-part={slot}
              className="absolute bottom-6 flex h-20 -translate-x-1/2 flex-col items-center"
              style={{ left }}
            >
              <span
                className={cn(
                  'w-px bg-(--border-color-ds-selected)',
                  row === 0 ? 'h-6' : 'h-13'
                )}
              />
              <span className="pt-1 text-ds-label-md font-semibold text-ds-default">
                {slot}
              </span>
            </span>
          ))}
        </div>
      </div>
      <dl className="m-0 grid grid-cols-1 gap-x-space-lg gap-y-space-sm sm:grid-cols-2">
        {parts.map(({ slot, description }) => (
          <div key={slot}>
            <dt className="text-ds-label-md font-semibold text-ds-default">
              {slot}
            </dt>
            <dd className="m-0 text-ds-body-md text-ds-subtle">
              {description}
            </dd>
          </div>
        ))}
      </dl>
      {caption ? (
        <figcaption className="text-ds-body-md text-ds-subtle">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

Anatomy.displayName = 'Anatomy'
