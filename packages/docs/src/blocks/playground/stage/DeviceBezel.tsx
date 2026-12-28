import React from 'react'
import { cn } from '@ui/utils/tailwind'
import type { DeviceFrame } from '@/blocks/playground/_utils/devicePresets'

export interface DeviceBezelProps {
  frame: DeviceFrame
  isLandscape: boolean
  children: React.ReactNode
}

const bezelBase =
  'relative border border-ds-bold bg-ds-accent-gray-bolder shadow-(--shadow-ds-elevation-overlay)'

const cameraBase = 'absolute rounded-full bg-ds-neutral-bold'

const BEZELS: Record<
  Exclude<DeviceFrame, 'none'>,
  { portrait: string; landscape: string }
> = {
  phone: {
    portrait: 'rounded-[48px] px-3 pt-10 pb-8',
    landscape: 'rounded-[48px] py-3 pl-10 pr-8',
  },
  'phone-classic': {
    portrait: 'rounded-[40px] px-3 pt-16 pb-16',
    landscape: 'rounded-[40px] py-3 px-16',
  },
  'phone-punch': {
    portrait: 'rounded-[36px] px-2.5 pt-8 pb-6',
    landscape: 'rounded-[36px] py-2.5 pl-8 pr-6',
  },
  tablet: {
    portrait: 'rounded-[32px] p-6',
    landscape: 'rounded-[32px] p-6',
  },
}

const SCREEN_RADIUS: Record<Exclude<DeviceFrame, 'none'>, string> = {
  phone: '[&>[data-testid=playground-frame]]:rounded-[36px]',
  'phone-classic': '[&>[data-testid=playground-frame]]:rounded-sm',
  'phone-punch': '[&>[data-testid=playground-frame]]:rounded-[26px]',
  tablet: '[&>[data-testid=playground-frame]]:rounded-lg',
}

const Camera: React.FC<{ frame: DeviceFrame; isLandscape: boolean }> = ({
  frame,
  isLandscape,
}) => {
  const position = isLandscape
    ? 'left-3 top-1/2 -translate-y-1/2'
    : 'top-3 left-1/2 -translate-x-1/2'
  if (frame === 'phone')
    return (
      <span
        className={cn(
          cameraBase,
          position,
          isLandscape ? 'left-3.5 h-20 w-3' : 'top-3.5 h-3 w-20'
        )}
      />
    )
  if (frame === 'phone-classic')
    return (
      <>
        <span
          className={cn(
            cameraBase,
            isLandscape
              ? 'left-6 top-1/2 h-12 w-1.5 -translate-y-1/2'
              : 'top-7 left-1/2 h-1.5 w-12 -translate-x-1/2'
          )}
        />
        <span
          className={cn(
            'absolute size-10 rounded-full border-2 border-ds-bold',
            isLandscape
              ? 'right-3 top-1/2 -translate-y-1/2'
              : 'bottom-3 left-1/2 -translate-x-1/2'
          )}
        />
      </>
    )
  return <span className={cn(cameraBase, position, 'size-2.5')} />
}

const HomeIndicator: React.FC<{ isLandscape: boolean }> = ({ isLandscape }) => (
  <span
    className={cn(
      cameraBase,
      'opacity-60',
      isLandscape
        ? 'right-3 top-1/2 h-24 w-1 -translate-y-1/2'
        : 'bottom-3 left-1/2 h-1 w-24 -translate-x-1/2'
    )}
  />
)

const bezelClass = (frame: DeviceFrame, isLandscape: boolean) => {
  if (frame === 'none') return 'contents'
  const bezel = BEZELS[frame]
  return cn(
    bezelBase,
    isLandscape ? bezel.landscape : bezel.portrait,
    SCREEN_RADIUS[frame]
  )
}

export const DeviceBezel: React.FC<DeviceBezelProps> = ({
  frame,
  isLandscape,
  children,
}) => (
  <div
    data-testid="device-bezel"
    data-device-frame={frame}
    className={bezelClass(frame, isLandscape)}
  >
    {frame !== 'none' && (
      <span aria-hidden="true">
        <Camera frame={frame} isLandscape={isLandscape} />
        {frame === 'phone' && <HomeIndicator isLandscape={isLandscape} />}
      </span>
    )}
    {children}
  </div>
)
