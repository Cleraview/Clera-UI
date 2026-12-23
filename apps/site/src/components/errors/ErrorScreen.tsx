import type React from 'react'
import { cn } from '@clera/ui/utils'
import { PixelCode, pixelDrawMs } from './PixelCode'
import { PixelTrail } from './PixelTrail'
import './errors.style.css'

const DOTS =
  'bg-[radial-gradient(var(--border-color-ds-default)_1px,transparent_1px)] bg-size-[18px_18px] [mask-image:radial-gradient(70%_80%_at_50%_45%,black,transparent)]'

export interface ErrorScreenProps {
  code: string
  lead: string
  scene?: React.ReactNode
  trip?: (digit: number, order: number) => boolean
}

export const ErrorScreen: React.FC<ErrorScreenProps> = ({
  code,
  lead,
  scene,
  trip,
}) => (
  <main id="main" className="overflow-x-clip">
    <div className="mx-auto flex max-w-5xl flex-col items-center px-space-md py-16 text-center lg:py-24">
      <div className="relative flex w-full flex-col items-center py-space-2xl">
        <div aria-hidden className={cn('absolute inset-0', DOTS)} />
        <PixelTrail />
        <PixelCode
          code={code}
          trip={trip}
          className="relative w-full max-w-[40rem]"
          style={
            {
              '--pixel-draw-end': `${pixelDrawMs(code) + 700}ms`,
            } as React.CSSProperties
          }
        />
        {scene}
      </div>
      <h1 className="mt-space-2xl text-heading-4xl leading-[1.05] text-ds-default">
        {lead} <span className="text-ds-primary">error {code}</span>
      </h1>
    </div>
  </main>
)
