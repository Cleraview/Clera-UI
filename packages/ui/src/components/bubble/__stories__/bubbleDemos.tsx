import { isValidElement, useEffect, useRef, useState } from 'react'

import { Button } from '@/components/button'
import { Lightbox } from '@/components/lightbox'
import {
  Bubble,
  BubbleAudio,
  BubbleImage,
  type BubbleReaction,
  type BubbleStatus,
} from '..'
import { cancelButton, danielaAvatar, incoming, photos } from './bubbleSamples'

const reactionsKey = (reactions?: BubbleReaction[]) =>
  JSON.stringify(reactions ?? null, (_key, value) =>
    isValidElement(value) ? 'element' : value
  )

export const ReactionsDemo = (args: React.ComponentProps<typeof Bubble>) => (
  <Bubble key={reactionsKey(args.defaultReactions)} {...args} />
)

const useUploadProgress = () => {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const timer = setInterval(
      () => setProgress(value => (value >= 100 ? 0 : value + 4)),
      200
    )
    return () => clearInterval(timer)
  }, [])
  return progress
}

export const UploadingExample = (args: React.ComponentProps<typeof Bubble>) => {
  const progress = useUploadProgress()
  return (
    <div className="flex flex-col gap-space-md">
      <Bubble
        {...args}
        progress={progress}
        progressVariant="bar"
        actions={cancelButton}
        actionsPlacement="inside"
      >
        quarterly-report.pdf
      </Bubble>
      <Bubble {...args} progress={progress} progressVariant="border">
        Sending the recording now.
      </Bubble>
      <Bubble {...args} progress={progress} progressVariant="skeleton">
        <span className="block h-32 w-48" />
      </Bubble>
      <Bubble {...args} variant="light" progress={null}>
        Preparing the upload.
      </Bubble>
    </div>
  )
}

const toneUrl = (seconds: number) => {
  const rate = 8000
  const samples = rate * seconds
  const buffer = new ArrayBuffer(44 + samples * 2)
  const view = new DataView(buffer)
  const write = (offset: number, text: string) =>
    [...text].forEach((char, i) =>
      view.setUint8(offset + i, char.charCodeAt(0))
    )
  write(0, 'RIFF')
  view.setUint32(4, 36 + samples * 2, true)
  write(8, 'WAVEfmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, rate, true)
  view.setUint32(28, rate * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  write(36, 'data')
  view.setUint32(40, samples * 2, true)
  for (let i = 0; i < samples; i++) {
    const envelope = Math.abs(Math.sin((i / rate) * Math.PI * 1.5))
    const sample = Math.sin((i / rate) * 2 * Math.PI * 330) * envelope * 0.3
    view.setInt16(44 + i * 2, sample * 0x7fff, true)
  }
  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }))
}

export const AudioExample = (args: React.ComponentProps<typeof Bubble>) => {
  const [src, setSrc] = useState<string>()
  useEffect(() => {
    const url = toneUrl(8)
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [])
  return (
    <div className="flex flex-col gap-space-md">
      <Bubble {...args}>{src && <BubbleAudio src={src} duration={8} />}</Bubble>
      <Bubble
        {...args}
        side="end"
        variant="primary"
        name={undefined}
        avatar={undefined}
      >
        {src && <BubbleAudio src={src} duration={8} />}
      </Bubble>
    </div>
  )
}

type ConversationMessage = {
  id: number
  side: 'start' | 'end'
  text: string
  status?: BubbleStatus
}

const INITIAL_MESSAGES: ConversationMessage[] = [
  { id: 1, side: 'start', text: 'Do you have the latest brand file?' },
  { id: 2, side: 'end', text: 'Sending the file now', status: 'read' },
]

const positionOf = (messages: ConversationMessage[], index: number) => {
  const side = messages[index].side
  const joinsPrevious = messages[index - 1]?.side === side
  const joinsNext = messages[index + 1]?.side === side
  if (joinsPrevious) return joinsNext ? 'middle' : 'last'
  return joinsNext ? 'first' : 'single'
}

export const ConversationDemo = ({
  side: _side,
  avatar: _avatar,
  name: _name,
  children: _children,
  time: _time,
  status: _status,
  typing: _typing,
  typingLabel: _typingLabel,
  onRetry: _onRetry,
  animate: _animate,
  position: _position,
  ...args
}: React.ComponentProps<typeof Bubble>) => {
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [typing, setTyping] = useState(true)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  const later = (run: () => void, delay: number) => {
    timers.current.push(setTimeout(run, delay))
  }

  const setStatus = (id: number, status: BubbleStatus) =>
    setMessages(current =>
      current.map(message =>
        message.id === id ? { ...message, status } : message
      )
    )

  const receive = () => {
    setTyping(true)
    later(() => {
      setTyping(false)
      setMessages(current => [
        ...current,
        {
          id: Date.now(),
          side: 'start',
          text: incoming[current.length % incoming.length],
        },
      ])
    }, 900)
  }

  const send = (fails: boolean) => {
    const id = Date.now()
    setMessages(current => [
      ...current,
      {
        id,
        side: 'end',
        text: fails ? 'One more thing' : 'Looks good to me',
        status: 'sending',
      },
    ])
    later(() => setStatus(id, fails ? 'error' : 'delivered'), 800)
  }

  return (
    <div className="flex flex-col gap-space-md">
      <div
        role="log"
        aria-label="Conversation"
        className="flex flex-col gap-0.5"
      >
        {messages.map((message, index) => {
          const position = positionOf(messages, index)
          const own = message.side === 'end'
          return (
            <Bubble
              {...args}
              key={message.id}
              side={message.side}
              variant={own ? 'primary' : args.variant}
              position={position}
              name={own ? undefined : 'Daniela Moore'}
              avatar={own ? undefined : danielaAvatar}
              time={index < 2 ? '9:40' : 'now'}
              status={message.status}
              animate={message.id > 2}
              onRetry={() => setStatus(message.id, 'delivered')}
              className={
                position === 'first' || position === 'single'
                  ? 'mt-space-sm first:mt-0'
                  : undefined
              }
            >
              {message.text}
            </Bubble>
          )
        })}
        {typing && (
          <Bubble
            avatar={danielaAvatar}
            typing
            typingLabel="Daniela is typing"
            className="mt-space-sm"
          />
        )}
      </div>
      <div className="flex flex-wrap gap-space-sm">
        <Button size="sm" variant="outlineLight" onClick={receive}>
          Receive a message
        </Button>
        <Button size="sm" variant="outlineLight" onClick={() => send(false)}>
          Send a message
        </Button>
        <Button size="sm" variant="outlineLight" onClick={() => send(true)}>
          Send one that fails
        </Button>
      </div>
    </div>
  )
}

const imagePhotos = photos.map((photo, index) => ({
  ...photo,
  caption: index === 0 ? 'From the offsite on Friday' : undefined,
}))

export const ImageMessageExample = (
  args: React.ComponentProps<typeof Bubble>
) => {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const show = (start: number) => {
    setIndex(start)
    setOpen(true)
  }

  return (
    <div className="flex flex-col gap-space-md">
      <Bubble {...args}>
        <BubbleImage
          images={imagePhotos.slice(0, 1)}
          caption="From the offsite on Friday."
          onImageClick={show}
        />
      </Bubble>
      <Bubble
        {...args}
        side="end"
        variant="primary"
        name={undefined}
        avatar={undefined}
      >
        <BubbleImage
          images={imagePhotos.slice(1)}
          onImageClick={start => show(start + 1)}
        />
      </Bubble>
      <Lightbox
        images={imagePhotos}
        open={open}
        onOpenChange={setOpen}
        index={index}
        onIndexChange={setIndex}
        label="Chat photos"
      />
    </div>
  )
}
