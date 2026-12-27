'use client'

import React, { forwardRef, useState } from 'react'
import { GoChevronDown } from 'react-icons/go'
import { RiListSettingsLine } from 'react-icons/ri'
import { Button } from '@ui/components/button'
import { Drawer } from '@ui/components/drawer'
import { Popover } from '@ui/components/popover'
import { useMediaQuery } from '@ui/hooks/layout/use-media-query'
import {
  PreferenceFields,
  type PreferenceFieldsProps,
} from '@/blocks/canvas/PreferenceFields'
import { preferencesTrigger } from '@/blocks/canvas/styles'

export const COMPACT_QUERY = '(max-width: 639px)'

const PreferencesTrigger = forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>((props, ref) => (
  <Button
    ref={ref}
    variant="ghost"
    size="sm"
    icon={<RiListSettingsLine />}
    className={preferencesTrigger}
    {...props}
  >
    <span className="inline-flex items-center gap-space-xs whitespace-nowrap">
      Preferences
      <GoChevronDown aria-hidden="true" />
    </span>
  </Button>
))
PreferencesTrigger.displayName = 'PreferencesTrigger'

const PreferencesSheet: React.FC<PreferenceFieldsProps> = fieldProps => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <PreferencesTrigger
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        data-state={isOpen ? 'open' : 'closed'}
        onClick={() => setIsOpen(true)}
      />
      <Drawer
        open={isOpen}
        onClose={() => setIsOpen(false)}
        position="bottom"
        title="Preferences"
        showCloseButton
      >
        <Drawer.Content position="bottom">
          <PreferenceFields {...fieldProps} />
        </Drawer.Content>
      </Drawer>
    </>
  )
}

export const CanvasPreferences: React.FC<
  PreferenceFieldsProps
> = fieldProps => {
  const isCompact = useMediaQuery(COMPACT_QUERY)
  if (isCompact) return <PreferencesSheet {...fieldProps} />
  return (
    <Popover
      align="start"
      title="Preferences"
      className="w-[360px] max-w-[calc(100vw-2rem)]"
      trigger={<PreferencesTrigger />}
    >
      <PreferenceFields {...fieldProps} />
    </Popover>
  )
}
