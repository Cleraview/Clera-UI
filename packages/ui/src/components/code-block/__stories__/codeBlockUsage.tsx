import { CodeBlock } from '@/components/code-block'

export function InstallGuideScene() {
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-space-sm">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Install
      </span>
      <span className="text-ds-body-md text-ds-subtle">
        Add the package with your package manager.
      </span>
      <CodeBlock
        lineNumbers={false}
        items={[
          { label: 'pnpm', language: 'bash', code: 'pnpm add @clera/ui' },
          { label: 'npm', language: 'bash', code: 'npm install @clera/ui' },
          { label: 'yarn', language: 'bash', code: 'yarn add @clera/ui' },
        ]}
      />
    </div>
  )
}

export function ApiSnippetScene() {
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-space-sm">
      <span className="text-ds-heading-sm font-semibold text-ds-default">
        Webhooks
      </span>
      <span className="text-ds-body-md text-ds-subtle">
        Check the signature of every request.
      </span>
      <CodeBlock
        title="verify.ts"
        language="ts"
        highlightLines={[3]}
        code={`import { verify } from '@acme/webhooks'

export const isValid = (body: string, signature: string) =>
  verify(body, signature, process.env.WEBHOOK_SECRET!)`}
      />
    </div>
  )
}

export function TabbedVariantsPreview() {
  return (
    <CodeBlock
      className="w-full"
      lineNumbers={false}
      items={[
        { label: 'pnpm', language: 'bash', code: 'pnpm add @clera/ui' },
        { label: 'npm', language: 'bash', code: 'npm install @clera/ui' },
      ]}
    />
  )
}

export function StackedVariantsPreview() {
  return (
    <div className="flex w-full flex-col gap-space-xs">
      <CodeBlock
        lineNumbers={false}
        language="bash"
        code="pnpm add @clera/ui"
      />
      <CodeBlock
        lineNumbers={false}
        language="bash"
        code="npm install @clera/ui"
      />
    </div>
  )
}

export function CommandWithoutNumbersPreview() {
  return (
    <CodeBlock
      className="w-full"
      lineNumbers={false}
      language="bash"
      code="pnpm dev"
    />
  )
}

export function CommandWithNumbersPreview() {
  return <CodeBlock className="w-full" language="bash" code="pnpm dev" />
}
