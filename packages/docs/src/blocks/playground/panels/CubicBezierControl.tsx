'use client'

import React, { forwardRef, useState } from 'react'
import { FiEdit2 } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { Drawer } from '@ui/components/drawer'
import { Input } from '@ui/components/form'
import { Popover } from '@ui/components/popover'
import { COMPACT_QUERY } from '@/blocks/canvas/CanvasPreferences'
import { BezierEditor } from '@/components/bezier-editor'
import { useMediaQuery } from '@ui/hooks/layout/use-media-query'
import { controlId } from '@/blocks/playground/_utils/controlId'

export interface CubicBezierControlProps {
  name: string
  value: string
  onChange: (value: string) => void
}

const EditTrigger = forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button> & { name: string }
>(({ name, ...props }, ref) => (
  <Button
    ref={ref}
    type="button"
    size="sm"
    variant="outlineSecondary"
    icon={<FiEdit2 />}
    aria-haspopup="dialog"
    {...props}
  >
    Edit<span className="sr-only"> {name} curve</span>
  </Button>
))
EditTrigger.displayName = 'EditTrigger'

export const CubicBezierControl: React.FC<CubicBezierControlProps> = ({
  name,
  value,
  onChange,
}) => {
  const isCompact = useMediaQuery(COMPACT_QUERY)
  const [isOpen, setIsOpen] = useState(false)
  const title = `Edit ${name}`
  const editor = <BezierEditor value={value} onValueChange={onChange} />

  const trigger = (
    <EditTrigger
      name={name}
      aria-expanded={isOpen}
      onClick={isCompact ? () => setIsOpen(true) : undefined}
    />
  )

  return (
    <div className="flex items-center gap-space-sm">
      <div className="min-w-0 flex-1 [&_input]:cursor-pointer">
        <Input
          id={controlId(name)}
          label=""
          inputSize="sm"
          fullWidth
          readOnly
          value={value}
          onClick={() => setIsOpen(true)}
        />
      </div>
      {isCompact ? (
        <>
          {trigger}
          <Drawer
            open={isOpen}
            onClose={() => setIsOpen(false)}
            position="bottom"
            title={title}
            showCloseButton
          >
            <Drawer.Content position="bottom">{editor}</Drawer.Content>
          </Drawer>
        </>
      ) : (
        <Popover
          open={isOpen}
          onOpenChange={setIsOpen}
          side="left"
          align="center"
          title={title}
          className="w-[580px] max-w-[calc(100vw-2rem)]"
          trigger={trigger}
        >
          {editor}
        </Popover>
      )}
    </div>
  )
}
