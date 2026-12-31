import type React from 'react'
import { cn } from '@clera/ui/utils'

export interface DemoFrameProps {
  id: string
  label: string
  selected: boolean
  className?: string
  children: React.ReactNode
}

export const DemoFrame: React.FC<DemoFrameProps> = ({
  id,
  label,
  selected,
  className,
  children,
}) => (
  <div data-demo-frame={id} data-pop className={cn('absolute w-64', className)}>
    <p
      className={cn(
        'mb-1.5 text-ds-label-sm transition-colors',
        selected ? 'text-ds-primary' : 'text-ds-subtle'
      )}
    >
      {label}
    </p>
    <div
      className={cn(
        'relative rounded-xl border bg-ds-elevation-surface p-space-lg shadow-sm transition-[border-color,box-shadow] duration-300',
        selected
          ? 'border-(--background-color-ds-primary-bold) shadow-md'
          : 'border-ds-default'
      )}
    >
      {selected ? (
        <>
          {[
            '-top-1 -left-1',
            '-top-1 -right-1',
            '-bottom-1 -left-1',
            '-right-1 -bottom-1',
          ].map(corner => (
            <span
              key={corner}
              className={cn(
                'absolute size-2 border border-(--background-color-ds-primary-bold) bg-ds-elevation-surface',
                corner
              )}
            />
          ))}
        </>
      ) : null}
      {children}
    </div>
  </div>
)
