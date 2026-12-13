import { useEffect, useMemo, useState } from 'react'
import {
  FiArrowDownCircle,
  FiCode,
  FiCornerUpLeft,
  FiEye,
} from 'react-icons/fi'
import { MdPause, MdPlayArrow, MdStop } from 'react-icons/md'
import { Button } from '@/components/button'
import {
  Bubble,
  BubbleAudio,
  BubbleFile,
  BubbleGroup,
  BubbleQuote,
  type BubbleReaction,
  type BubbleStatus,
} from '..'
import { cancelButton, danielaAvatar, incoming } from './bubbleSamples'

const reactionsKey = (reactions?: BubbleReaction[]) =>
  JSON.stringify(reactions ?? null, (key, value) =>
    key === 'emoji' && typeof value !== 'string' ? 'element' : value
  )

export const ReactionsDemo = (args: React.ComponentProps<typeof Bubble>) => (
  <Bubble key={reactionsKey(args.defaultReactions)} {...args} />
)

export const LiveMessagesDemo = (args: React.ComponentProps<typeof Bubble>) => {
  const [messages, setMessages] = useState<
    { id: number; text: string; side: 'start' | 'end' }[]
  >([{ id: 0, text: 'Morning! Ready for the release?', side: 'start' }])
  const add = (side: 'start' | 'end') =>
    setMessages(current => [
      ...current,
      {
        id: current.length,
        side,
        text:
          side === 'end'
            ? 'Looks good to me'
            : incoming[current.length % incoming.length],
      },
    ])

  return (
    <div className="flex flex-col gap-space-sm">
      <div
        role="log"
        aria-label="Conversation"
        className="flex flex-col gap-space-sm"
      >
        {messages.map(message => (
          <Bubble
            {...args}
            key={message.id}
            animate={message.id > 0}
            side={message.side}
            avatar={message.side === 'start' ? danielaAvatar : undefined}
          >
            {message.text}
          </Bubble>
        ))}
      </div>
      <div className="flex gap-space-sm">
        <Button size="sm" variant="outlineLight" onClick={() => add('start')}>
          Receive a message
        </Button>
        <Button size="sm" variant="outlineLight" onClick={() => add('end')}>
          Send a message
        </Button>
      </div>
    </div>
  )
}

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
  const src = useMemo(() => toneUrl(8), [])
  useEffect(() => () => URL.revokeObjectURL(src), [src])
  return (
    <div className="flex flex-col gap-space-md">
      <Bubble {...args}>
        <BubbleAudio src={src} duration={8} />
      </Bubble>
      <Bubble {...args} side="end" name={undefined} avatar={undefined}>
        <BubbleAudio src={src} duration={8} />
      </Bubble>
    </div>
  )
}

export const CustomIconsExample = (
  args: React.ComponentProps<typeof Bubble>
) => {
  const src = useMemo(() => toneUrl(6), [])
  useEffect(() => () => URL.revokeObjectURL(src), [src])
  return (
    <div className="flex flex-col gap-space-md">
      <Bubble {...args}>
        <BubbleAudio
          src={src}
          duration={6}
          showStop
          icons={{
            play: <MdPlayArrow />,
            pause: <MdPause />,
            stop: <MdStop />,
          }}
        />
      </Bubble>
      <Bubble {...args}>
        <BubbleFile
          name="design-tokens.json"
          size={18_000}
          href="#"
          icons={{ file: <FiCode />, download: <FiArrowDownCircle /> }}
        />
      </Bubble>
      <Bubble {...args}>
        <BubbleQuote author="Daniela Moore" icon={<FiCornerUpLeft />}>
          Are we still on for the design review at 3?
        </BubbleQuote>
        Yes, see you there.
      </Bubble>
      <Bubble
        {...args}
        status="read"
        statusIcons={{ read: <FiEye /> }}
        time="9:41"
      >
        Your own read receipt icon.
      </Bubble>
    </div>
  )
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
  ...args
}: React.ComponentProps<typeof Bubble>) => {
  const [sent, setSent] = useState<
    { id: number; text: string; status: BubbleStatus }[]
  >([{ id: 1, text: 'Sending the file now', status: 'read' }])

  const send = () => {
    const id = Date.now()
    setSent(current => [
      ...current,
      { id, text: 'One more thing', status: 'sending' },
    ])
    setTimeout(
      () =>
        setSent(current =>
          current.map(message =>
            message.id === id ? { ...message, status: 'error' } : message
          )
        ),
      800
    )
  }

  const retry = (id: number) =>
    setSent(current =>
      current.map(message =>
        message.id === id ? { ...message, status: 'delivered' } : message
      )
    )

  return (
    <div
      role="log"
      aria-label="Conversation"
      className="flex flex-col gap-space-md"
    >
      <BubbleGroup name="Daniela Moore" avatar={danielaAvatar}>
        <Bubble {...args} time="9:40">
          Do you have the latest brand file?
        </Bubble>
      </BubbleGroup>
      <BubbleGroup side="end">
        {sent.map((message, index) => (
          <Bubble
            {...args}
            key={message.id}
            time={index === sent.length - 1 ? '9:41' : undefined}
            status={message.status}
            onRetry={() => retry(message.id)}
          >
            {message.text}
          </Bubble>
        ))}
      </BubbleGroup>
      <Bubble avatar={danielaAvatar} typing typingLabel="Daniela is typing" />
      <Button
        size="sm"
        variant="outlineLight"
        className="self-start"
        onClick={send}
      >
        Send a message that fails
      </Button>
    </div>
  )
}
