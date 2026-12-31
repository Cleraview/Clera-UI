import React from 'react'
import { cn } from '@ui/utils/tailwind'
import { CopyCode } from '@/pages/foundations/color/_components/CopyCode'

export interface TokenRow {
  token: string
  value: string
  preview?: React.ReactNode
  use: React.ReactNode
}

export interface TokenTableProps {
  rows: TokenRow[]
  tokenLabel?: string
  previewLabel?: string
  className?: string
}

export const TokenTable: React.FC<TokenTableProps> = ({
  rows,
  tokenLabel = 'Token',
  previewLabel = 'Preview',
  className,
}) => {
  const previews = rows.some(row => row.preview)
  return (
    <div className={cn('not-prose my-space-md overflow-x-auto', className)}>
      <table className="sb-unstyled m-0! w-full min-w-[560px] border-collapse text-left">
        <thead>
          <tr className="border-b border-ds-default text-ds-label-sm text-ds-subtle">
            <th className="py-space-sm pr-space-sm font-medium">
              {tokenLabel}
            </th>
            <th className="py-space-sm pr-space-sm font-medium">Value</th>
            {previews ? (
              <th className="py-space-sm pr-space-sm font-medium">
                {previewLabel}
              </th>
            ) : null}
            <th className="py-space-sm font-medium">Use it for</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr
              key={row.token}
              className="border-b border-ds-default align-middle"
            >
              <td className="py-space-sm pr-space-sm">
                <CopyCode
                  value={row.token}
                  className="text-[13px] font-medium"
                />
              </td>
              <td className="py-space-sm pr-space-sm font-mono text-[12px] whitespace-nowrap text-ds-subtle">
                {row.value}
              </td>
              {previews ? (
                <td className="py-space-sm pr-space-sm">{row.preview}</td>
              ) : null}
              <td className="py-space-sm text-ds-body-sm text-ds-subtle">
                {row.use}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

TokenTable.displayName = 'TokenTable'
