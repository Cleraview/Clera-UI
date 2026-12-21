'use client'

import { useEffect, useRef, useState } from 'react'
import type React from 'react'
import { FiCheck, FiCopy } from 'react-icons/fi'

const COMMAND = 'pnpm add @clera/ui'

export const InstallCommand: React.FC = () => {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COMMAND)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="inline-flex items-center gap-space-sm rounded-full border border-ds-default bg-ds-elevation-surface py-space-xs pr-space-xs pl-space-lg font-(family-name:--font-code) text-body-md text-ds-default">
      <span aria-hidden className="text-ds-subtle">
        $
      </span>
      <code>{COMMAND}</code>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy install command"
        className="inline-flex size-8 items-center justify-center rounded-full text-ds-subtle transition-colors hover:bg-ds-neutral-subtle-hovered hover:text-ds-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)"
      >
        {copied ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </div>
  )
}
