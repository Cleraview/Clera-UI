'use client'

import { useState } from 'react'
import { Button, type ButtonProps } from '@/components/button'
import { BaseAlertDialog } from '@/components/alert-dialog/AlertDialog'

export interface AttachmentConfirmation {
  title?: string
  message?: string
  okText?: string
  cancelText?: string
  okButtonVariant?: ButtonProps['variant']
  cancelButtonVariant?: ButtonProps['variant']
}

export type AttachmentConfirm = boolean | AttachmentConfirmation

type ResolvedConfirmation = Required<AttachmentConfirmation>

export const resolveConfirmation = (
  confirm: AttachmentConfirm | undefined,
  defaults: ResolvedConfirmation
): ResolvedConfirmation | null => {
  if (!confirm) return null
  return confirm === true ? defaults : { ...defaults, ...confirm }
}

interface AttachmentActionProps {
  label: string
  className: string
  disabled: boolean
  confirmation: ResolvedConfirmation | null
  onAction: () => void | Promise<void>
  children: React.ReactNode
}

export const AttachmentAction = ({
  label,
  className,
  disabled,
  confirmation,
  onAction,
  children,
}: AttachmentActionProps) => {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleConfirm = async () => {
    setLoading(true)
    try {
      await onAction()
      setOpen(false)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button
        type="button"
        className={className}
        aria-label={label}
        aria-haspopup={confirmation ? 'dialog' : undefined}
        onClick={() => (confirmation ? setOpen(true) : onAction())}
        disabled={disabled}
      >
        {children}
      </button>

      {confirmation && (
        <BaseAlertDialog
          open={open}
          onOpenChange={setOpen}
          title={confirmation.title}
          description={confirmation.message}
          size="sm"
          loading={loading}
        >
          <BaseAlertDialog.Footer>
            <Button
              variant={confirmation.cancelButtonVariant}
              disabled={loading}
              onClick={() => setOpen(false)}
            >
              {confirmation.cancelText}
            </Button>
            <Button
              variant={confirmation.okButtonVariant}
              loading={loading}
              onClick={handleConfirm}
            >
              {confirmation.okText}
            </Button>
          </BaseAlertDialog.Footer>
        </BaseAlertDialog>
      )}
    </>
  )
}
