import type { CodeBlockItem } from '..'

export const messageCode = `
  import { Avatar, Bubble } from '@clera/ui'

  export function IncomingMessage() {
    return (
      <Bubble
        name="Daniela Moore"
        avatar={<Avatar name="Daniela Moore" size="sm" />}
        time="9:41"
      >
        Is the design review still on for today?
      </Bubble>
    )
  }
`

export const frameworkItems: CodeBlockItem[] = [
  {
    value: 'react',
    label: 'React',
    language: 'tsx',
    filename: 'src/App.tsx',
    code: `
      import { Button } from '@clera/ui'
      import '@clera/ui/styles.css'

      export default function App() {
        return <Button variant="primary">Get started</Button>
      }
    `,
  },
  {
    value: 'next',
    label: 'Next.js',
    language: 'tsx',
    filename: 'app/page.tsx',
    code: `
      'use client'

      import { Button } from '@clera/ui'

      export default function Page() {
        return <Button variant="primary">Get started</Button>
      }
    `,
  },
  {
    value: 'js',
    label: 'JavaScript',
    language: 'jsx',
    filename: 'src/App.jsx',
    code: `
      import { Button } from '@clera/ui'

      export default function App() {
        return <Button variant="primary">Get started</Button>
      }
    `,
  },
  {
    value: 'ts',
    label: 'TypeScript',
    language: 'ts',
    filename: 'src/theme.ts',
    code: `
      import type { ButtonProps } from '@clera/ui'

      export const primaryAction: ButtonProps = {
        variant: 'primary',
        size: 'md',
      }
    `,
  },
]

export const installItems: CodeBlockItem[] = [
  { label: 'pnpm', language: 'bash', code: 'pnpm add @clera/ui' },
  { label: 'npm', language: 'bash', code: 'npm install @clera/ui' },
  { label: 'yarn', language: 'bash', code: 'yarn add @clera/ui' },
  { label: 'bun', language: 'bash', code: 'bun add @clera/ui' },
]

export const highlightCode = `
  import { useState } from 'react'
  import { Bubble } from '@clera/ui'

  export function ReactionMessage() {
    const [reactions, setReactions] = useState([{ emoji: '👍', count: 2 }])

    return (
      <Bubble reactions={reactions} onReactionsChange={setReactions}>
        Shipping the release today.
      </Bubble>
    )
  }
`

export const longCode = `
  import { useState } from 'react'
  import { Bubble, BubbleGroup, type BubbleStatus } from '@clera/ui'

  interface Message {
    id: string
    side: 'start' | 'end'
    text: string
    time: string
    status?: BubbleStatus
  }

  const MESSAGES: Message[] = [
    { id: '1', side: 'start', text: 'Morning! Is the review still on?', time: '9:02' },
    { id: '2', side: 'end', text: 'Yes, 2pm in the small room.', time: '9:03', status: 'read' },
    { id: '3', side: 'start', text: 'Great, I will bring the prototype.', time: '9:04' },
    { id: '4', side: 'end', text: 'Perfect, see you there.', time: '9:05', status: 'delivered' },
  ]

  export function Conversation() {
    const [messages] = useState(MESSAGES)

    return (
      <div className="flex flex-col gap-space-sm">
        {messages.map(message => (
          <BubbleGroup key={message.id} side={message.side}>
            <Bubble time={message.time} status={message.status}>
              {message.text}
            </Bubble>
          </BubbleGroup>
        ))}
      </div>
    )
  }
`
