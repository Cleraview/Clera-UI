import type React from 'react'
import { cn } from '@clera/ui/utils'
import { DOT_GRID } from '~/utils/styles/patterns'
import { ErrorHeadline } from './ErrorHeadline'
import { ErrorPageMarker } from './ErrorPageMarker'
import { PixelCode } from './PixelCode'
import { pixelDrawMs } from './_utils/pixel'
import { PixelTrail } from './PixelTrail'
import './errors.style.css'

const DOTS = cn(
  DOT_GRID,
  'bg-size-[18px_18px] [mask-image:radial-gradient(70%_80%_at_50%_45%,black,transparent)]'
)

export interface ErrorScreenProps {
  code: string
  messages: string[]
  scene?: React.ReactNode
  trip?: (digit: number, order: number) => boolean
}

export const ErrorScreen: React.FC<ErrorScreenProps> = ({
  code,
  messages,
  scene,
  trip,
}) => (
  <main id="main" className="overflow-x-clip">
    <ErrorPageMarker />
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
      <h1 className="mt-space-2xl text-ds-heading-4xl leading-[1.05] text-ds-default">
        <ErrorHeadline messages={messages} />
      </h1>
    </div>
  </main>
)
