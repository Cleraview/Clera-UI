import React from 'react'
import { cn } from '@ui/utils/tailwind'
import { docsColumns } from './layout'

type Props = {
  children: React.ReactNode
  className?: string
}

export const DocsLayout: React.FC<Props> = ({ children, className }) => {
  const parts = React.Children.toArray(children)
  const main = parts[0]
  const side = parts.slice(1)

  return (
    <div data-docs-layout="" className={cn('relative', className)}>
      <div className={docsColumns.row}>
        <div className={docsColumns.main}>{main}</div>

        {side.length > 0 && (
          <div className={docsColumns.side}>
            <div className="sticky top-10">{side}</div>
          </div>
        )}
      </div>
    </div>
  )
}
