import React, { useEffect, useState } from 'react'
import { Input } from '@ui/components/form'
import { VIEWPORT_SIZE_LIMITS } from '@/blocks/playground/_utils/devicePresets'
import { clampViewportLength } from '@/blocks/playground/_utils/viewportSize'

export interface ViewportSizeInputProps {
  label: string
  value: number
  onCommit: (value: number) => void
}

export const ViewportSizeInput: React.FC<ViewportSizeInputProps> = ({
  label,
  value,
  onCommit,
}) => {
  const [draft, setDraft] = useState(String(value))

  useEffect(() => {
    setDraft(String(value))
  }, [value])

  const commit = () => {
    const parsed = Number(draft)
    if (draft.trim() === '' || Number.isNaN(parsed)) {
      setDraft(String(value))
      return
    }
    const next = clampViewportLength(parsed)
    setDraft(String(next))
    if (next !== value) onCommit(next)
  }

  return (
    <div className="w-20 [&_input]:tabular-nums">
      <Input
        label=""
        aria-label={label}
        type="number"
        inputSize="sm"
        rounded="full"
        fullWidth
        min={VIEWPORT_SIZE_LIMITS.min}
        max={VIEWPORT_SIZE_LIMITS.max}
        value={draft}
        onChange={event => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={event => {
          if (event.key === 'Enter') commit()
        }}
      />
    </div>
  )
}
