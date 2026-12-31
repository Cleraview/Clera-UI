import James from '@clera/assets/photos/people/james-carter.jpg'
import { Avatar } from '@/components/avatar'
import { Bubble, BubbleGroup } from '@/components/bubble'
import {
  danielaAvatar,
  urlOf,
} from '@/components/bubble/__stories__/bubbleSamples'

const jamesAvatar = <Avatar name="James Carter" src={urlOf(James)} size="sm" />

export function TeamChatScene() {
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-space-md">
      <BubbleGroup name="Daniela Moore" avatar={danielaAvatar}>
        <Bubble>Morning! The new onboarding flow is live on staging.</Bubble>
        <Bubble
          time="9:41"
          defaultReactions={[{ emoji: '🎉', count: 2, label: 'Party' }]}
        >
          Can you give it a quick pass before standup?
        </Bubble>
      </BubbleGroup>
      <BubbleGroup side="end">
        <Bubble>On it. Checking the mobile layouts first.</Bubble>
        <Bubble time="9:43" status="read">
          Looks great so far 👏
        </Bubble>
      </BubbleGroup>
      <Bubble avatar={danielaAvatar} typing typingLabel="Daniela is typing" />
    </div>
  )
}

export function SupportChatScene() {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-space-md">
      <BubbleGroup name="James from Support" avatar={jamesAvatar}>
        <Bubble>Hi there! How can I help you today?</Bubble>
      </BubbleGroup>
      <BubbleGroup side="end">
        <Bubble time="14:02" status="delivered">
          My invoice for March shows the wrong plan.
        </Bubble>
      </BubbleGroup>
      <BubbleGroup name="James from Support" avatar={jamesAvatar}>
        <Bubble time="14:03">
          Thanks, I can see it. I will fix it and send a new copy.
        </Bubble>
      </BubbleGroup>
    </div>
  )
}

export function GroupedRunPreview() {
  return (
    <div className="flex w-full flex-col">
      <BubbleGroup name="Daniela Moore" avatar={danielaAvatar}>
        <Bubble>Morning!</Bubble>
        <Bubble>I pushed the new avatar sizes.</Bubble>
        <Bubble time="9:41">Can you take a look?</Bubble>
      </BubbleGroup>
    </div>
  )
}

export function RepeatedSenderPreview() {
  return (
    <div className="flex w-full flex-col gap-space-sm">
      <Bubble name="Daniela Moore" avatar={danielaAvatar} time="9:40">
        Morning!
      </Bubble>
      <Bubble name="Daniela Moore" avatar={danielaAvatar} time="9:40">
        I pushed the new avatar sizes.
      </Bubble>
      <Bubble name="Daniela Moore" avatar={danielaAvatar} time="9:41">
        Can you take a look?
      </Bubble>
    </div>
  )
}

export function SidesPreview() {
  return (
    <div className="flex w-full flex-col gap-space-sm">
      <Bubble avatar={danielaAvatar} time="9:41">
        Are we still on for 3?
      </Bubble>
      <Bubble side="end" time="9:42" status="read">
        Yes, see you there.
      </Bubble>
    </div>
  )
}

export function SameSidePreview() {
  return (
    <div className="flex w-full flex-col gap-space-sm">
      <Bubble avatar={danielaAvatar} time="9:41">
        Are we still on for 3?
      </Bubble>
      <Bubble avatar={jamesAvatar} time="9:42">
        Yes, see you there.
      </Bubble>
    </div>
  )
}

export function LastStatusPreview() {
  return (
    <div className="flex w-full flex-col">
      <BubbleGroup side="end">
        <Bubble>Sent the deck.</Bubble>
        <Bubble>Slides 4 to 6 are new.</Bubble>
        <Bubble time="9:43" status="read">
          Let me know what you think.
        </Bubble>
      </BubbleGroup>
    </div>
  )
}

export function EveryStatusPreview() {
  return (
    <div className="flex w-full flex-col">
      <BubbleGroup side="end">
        <Bubble time="9:42" status="read">
          Sent the deck.
        </Bubble>
        <Bubble time="9:42" status="read">
          Slides 4 to 6 are new.
        </Bubble>
        <Bubble time="9:43" status="read">
          Let me know what you think.
        </Bubble>
      </BubbleGroup>
    </div>
  )
}
