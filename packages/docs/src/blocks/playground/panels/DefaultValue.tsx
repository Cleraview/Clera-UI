import { Tooltip } from '@ui/components/tooltip'
import { focusRingClass } from '@/blocks/layout'
import { cn } from '@ui/utils/tailwind'

const DEFAULT_INLINE_MAX = 24

const defaultChipClass =
  'block truncate rounded bg-ds-neutral px-1 font-mono text-ds-default'

export const DefaultValue = ({
  name,
  value,
}: {
  name: string
  value?: string
}) => {
  const text = value === undefined || value === '' ? '""' : value
  const long = text.length > DEFAULT_INLINE_MAX || text.includes('\n')
  const flat = text.replace(/\s+/g, ' ')

  return (
    <span className="flex min-w-0 max-w-[55%] items-center gap-1 text-ds-label-xs! text-ds-subtle">
      <span className="shrink-0">Default</span>
      {long ? (
        <Tooltip
          side="left"
          content={
            <pre className="m-0! max-h-64 max-w-80 overflow-auto font-mono text-ds-label-xs! break-words whitespace-pre-wrap">
              {text}
            </pre>
          }
        >
          <button
            type="button"
            aria-label={`Default value of ${name}: ${flat}`}
            className={cn(
              defaultChipClass,
              'min-w-0 cursor-help text-left',
              focusRingClass
            )}
          >
            {flat}
          </button>
        </Tooltip>
      ) : (
        <code className={defaultChipClass}>{text}</code>
      )}
    </span>
  )
}
