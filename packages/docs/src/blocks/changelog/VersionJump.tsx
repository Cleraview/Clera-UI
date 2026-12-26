'use client'

import React from 'react'
import { ComboBox } from '@ui/components/form/combobox'
import type { Release } from '@/utils/changelog/changelogData'
import {
  UNRELEASED_OPTION,
  jumpOptions,
} from '@/blocks/changelog/_utils/jumpOptions'

export interface VersionJumpProps {
  releases: Release[]
  upcoming: number
  onSelect: (id: string | null) => void
}

export const VersionJump: React.FC<VersionJumpProps> = ({
  releases,
  upcoming,
  onSelect,
}) => (
  <div className="w-full max-w-64 @2xl:hidden">
    <ComboBox
      label="Jump to version"
      fullWidth
      placeholder="Find a version"
      emptyMessage="No version matches"
      groupBy="group"
      options={jumpOptions(releases, upcoming)}
      onChange={value => {
        if (!value) return
        onSelect(value === UNRELEASED_OPTION ? null : value)
      }}
    />
  </div>
)
