import { FiHeart } from 'react-icons/fi'
import { AnimatedNumber, Animate } from '@/components/animate'
import { Callout } from '@/components/callout'
import { Badge } from '@/components/badge'

export function SavedNoticeScene() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-space-md">
      <Animate show appear={false} preset="slide-down">
        <Callout
          variant="success"
          title="Changes saved"
          description="Your profile is up to date."
        />
      </Animate>
      <div className="flex flex-col gap-space-xs rounded-md border border-ds-default p-space-md">
        <span className="text-ds-label-md font-semibold text-ds-default">
          Profile
        </span>
        <span className="text-ds-body-md text-ds-subtle">
          Daniela Moore, Product designer
        </span>
      </div>
    </div>
  )
}

export function LiveCountScene() {
  return (
    <div className="mx-auto flex max-w-xs items-center justify-between rounded-md border border-ds-default px-space-md py-space-sm">
      <span className="flex items-center gap-space-xs text-ds-body-md text-ds-default">
        <FiHeart aria-hidden className="text-ds-destructive" />
        Likes
      </span>
      <Badge variant="light" size="md" rounded="lg">
        <AnimatedNumber value={128} />
      </Badge>
    </div>
  )
}

export function PurposefulMotionPreview() {
  return (
    <Animate show appear={false} preset="fade">
      <Callout variant="success" description="Invite sent to james@acme.com." />
    </Animate>
  )
}

export function DecorativeMotionPreview() {
  return (
    <div className="flex flex-col items-center gap-space-xs">
      <Callout variant="success" description="Invite sent to james@acme.com." />
      <span className="text-ds-body-sm text-ds-subtle">
        Bounces, spins and wobbles on a loop
      </span>
    </div>
  )
}

export function SharedTimingPreview() {
  return (
    <div className="flex flex-col items-center gap-space-xs text-ds-body-sm text-ds-subtle">
      <span>Menu, toast and dialog</span>
      <span className="font-semibold text-ds-default">
        all use --duration-ds-* and --ease-ds-*
      </span>
    </div>
  )
}

export function CustomTimingPreview() {
  return (
    <div className="flex flex-col items-center gap-space-xs text-ds-body-sm text-ds-subtle">
      <span>Menu 120ms, toast 450ms, dialog 900ms</span>
      <span className="font-semibold text-ds-default">
        each with its own easing curve
      </span>
    </div>
  )
}
