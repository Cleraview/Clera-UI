import {
  CodeBlock as BaseCodeBlock,
  type CodeBlockProps,
} from '@ui/components/code-block'

export const CodeBlock = (props: CodeBlockProps) => (
  <div className="sb-unstyled my-space-md">
    <BaseCodeBlock {...props} />
  </div>
)
