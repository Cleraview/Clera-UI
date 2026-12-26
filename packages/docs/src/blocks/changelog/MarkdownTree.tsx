import React from 'react'
import { cn } from '@ui/utils/tailwind'
import type { MarkdownNode } from '@/utils/changelog/changelogData'
import { CodeBlock } from '@/blocks/CodeBlock'
import { issueUrl } from '@/blocks/changelog/_utils/githubUrls'
import { splitIssueRefs } from '@/blocks/changelog/_utils/issueRefs'
import { ExternalLink } from '@/blocks/changelog/ExternalLink'

const INLINE_CODE =
  'rounded-sm bg-ds-neutral px-1 py-px font-(family-name:--font-code) text-[0.875em] text-ds-default'

const Text: React.FC<{ value: string }> = ({ value }) => (
  <>
    {splitIssueRefs(value).map((part, index) =>
      typeof part === 'string' ? (
        <React.Fragment key={index}>{part}</React.Fragment>
      ) : (
        <ExternalLink
          key={index}
          href={issueUrl(part.issue)}
          label={`Issue ${part.issue} on GitHub`}
          className="underline"
        >
          #{part.issue}
        </ExternalLink>
      )
    )}
  </>
)

const Children: React.FC<{ nodes?: MarkdownNode[] }> = ({ nodes = [] }) => (
  <>
    {nodes.map((node, index) => (
      <Node key={index} node={node} />
    ))}
  </>
)

const Node: React.FC<{ node: MarkdownNode }> = ({ node }) => {
  switch (node.type) {
    case 'text':
      return <Text value={node.value ?? ''} />
    case 'paragraph':
      return (
        <p className="m-0">
          <Children nodes={node.children} />
        </p>
      )
    case 'heading':
      return (
        <p className="m-0 font-semibold text-ds-default">
          <Children nodes={node.children} />
        </p>
      )
    case 'strong':
      return (
        <strong className="font-semibold">
          <Children nodes={node.children} />
        </strong>
      )
    case 'emphasis':
      return (
        <em>
          <Children nodes={node.children} />
        </em>
      )
    case 'delete':
      return (
        <del>
          <Children nodes={node.children} />
        </del>
      )
    case 'inlineCode':
      return <code className={INLINE_CODE}>{node.value}</code>
    case 'break':
      return <br />
    case 'link':
      return (
        <a
          href={node.url}
          className="text-ds-link underline underline-offset-2 hover:text-ds-link-pressed"
        >
          <Children nodes={node.children} />
        </a>
      )
    case 'list': {
      const List = node.ordered ? 'ol' : 'ul'
      return (
        <List
          className={cn(
            'm-0 flex flex-col gap-1 ps-space-lg',
            node.ordered ? 'list-decimal' : 'list-disc'
          )}
        >
          <Children nodes={node.children} />
        </List>
      )
    }
    case 'listItem':
      return (
        <li className="[&>p]:inline">
          <Children nodes={node.children} />
        </li>
      )
    case 'blockquote':
      return (
        <blockquote className="m-0 border-s-2 border-ds-default ps-space-md text-ds-subtle">
          <Children nodes={node.children} />
        </blockquote>
      )
    case 'code':
      return (
        <CodeBlock
          code={node.value ?? ''}
          language={node.lang ?? 'tsx'}
          lineNumbers={false}
        />
      )
    case 'thematicBreak':
      return <hr className="border-ds-default" />
    default:
      return node.children ? <Children nodes={node.children} /> : null
  }
}

export const MarkdownTree: React.FC<{
  nodes: MarkdownNode[]
  className?: string
}> = ({ nodes, className }) => (
  <div className={cn('flex flex-col gap-space-xs', className)}>
    <Children nodes={nodes} />
  </div>
)
