import React from 'react'
import { FiCheck, FiCopy } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { useCopyToClipboard } from '@ui/hooks/clipboard/use-copy-to-clipboard'

export interface CopyCodeProps {
  value: string
  compact?: boolean
  className?: string
}

export const CopyCode: React.FC<CopyCodeProps> = ({
  value,
  compact = false,
  className,
}) => {
  const { copy, copied } = useCopyToClipboard({
    timeout: 1200,
    copiedLabel: `Copied ${value}`,
  })

  return (
    <button
      type="button"
      onClick={() => copy(value)}
      aria-label={`Copy ${value}`}
      className={cn(
        'sb-unstyled group inline-flex max-w-full cursor-pointer items-center gap-1.5 rounded-sm px-1 py-0.5 text-left font-mono text-[12px] leading-5 text-ds-default hover:bg-ds-neutral focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused)',
        className
      )}
    >
      <span className="truncate">{compact && copied ? 'Copied' : value}</span>
      {compact ? null : copied ? (
        <FiCheck
          aria-hidden
          className="shrink-0 text-(--fill-ds-icon-success)"
        />
      ) : (
        <FiCopy
          aria-hidden
          className="shrink-0 text-(--fill-ds-icon-subtle) opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      )}
    </button>
  )
}

CopyCode.displayName = 'CopyCode'
