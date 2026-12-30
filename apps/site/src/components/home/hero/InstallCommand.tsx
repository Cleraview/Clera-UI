'use client'

import type React from 'react'
import { Button, useCopyToClipboard } from '@clera/ui'

const COMMAND = 'pnpm add @clera/ui'

export const InstallCommand: React.FC = () => {
  const copy = useCopyToClipboard()

  return (
    <div className="inline-flex items-center gap-space-sm rounded-full border border-ds-default bg-ds-elevation-surface py-space-xs pr-space-xs pl-space-lg font-(family-name:--font-code) text-ds-body-md text-ds-default">
      <span aria-hidden className="text-ds-subtle">
        $
      </span>
      <code>{COMMAND}</code>
      <Button
        variant="ghost"
        size="sm"
        rounded="full"
        aria-label="Copy install command"
        className="text-ds-subtle hover:text-ds-default"
        {...copy.getButtonProps({ value: COMMAND })}
      />
    </div>
  )
}
