import React from 'react'
import { MdTerminal } from 'react-icons/md'
import { CodeBlock } from '@ui/components/code-block'

export interface CodePanelProps {
  code: string
}

const Step = ({
  index,
  title,
  children,
}: {
  index: number
  title: string
  children: React.ReactNode
}) => (
  <li className="m-0! flex flex-col gap-space-xs">
    <div className="flex items-center gap-space-xs">
      <span
        aria-hidden
        className="flex size-5 items-center justify-center rounded-full bg-ds-neutral text-ds-label-xs! font-semibold text-ds-default"
      >
        {index}
      </span>
      <span className="text-ds-label-sm! font-semibold text-ds-default">
        {title}
      </span>
    </div>
    <div className="sb-unstyled">{children}</div>
  </li>
)

export const CodePanel: React.FC<CodePanelProps> = ({ code }) => (
  <ol
    data-testid="playground-code"
    className="m-0! flex list-none! flex-col gap-space-md p-0!"
  >
    <Step index={1} title="Install the package">
      <CodeBlock
        icon={<MdTerminal className="size-4" />}
        lineNumbers={false}
        items={[
          { label: 'pnpm', language: 'bash', code: 'pnpm add @clera/ui' },
          { label: 'npm', language: 'bash', code: 'npm install @clera/ui' },
          { label: 'yarn', language: 'bash', code: 'yarn add @clera/ui' },
          { label: 'bun', language: 'bash', code: 'bun add @clera/ui' },
        ]}
      />
    </Step>
    <Step index={2} title="Load the styles once at the root">
      <CodeBlock
        language="ts"
        lineNumbers={false}
        title="app/layout.tsx"
        code="import '@clera/ui/styles.css'"
      />
    </Step>
    <Step index={3} title="Use the component with your props">
      <CodeBlock language="tsx" code={code} />
    </Step>
  </ol>
)
