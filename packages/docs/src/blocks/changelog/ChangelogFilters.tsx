'use client'

import React from 'react'
import { FiSearch } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { ComboBox } from '@ui/components/form/combobox'
import { Input } from '@ui/components/form/input'
import { Select } from '@ui/components/form/select'
import type { ChangeType, Release } from '@/utils/changelog/changelogData'
import { CHANGE_TYPES } from '@/blocks/changelog/_utils/changeTypes'
import {
  isFiltering,
  type ChangelogFilter,
} from '@/blocks/changelog/_utils/filterChangelog'
import { packageLabel } from '@/blocks/changelog/_utils/packageLabel'
import {
  ALL_VERSIONS,
  versionOptions,
} from '@/blocks/changelog/_utils/versionOptions'
import { ALL_COMPONENTS } from '@/blocks/changelog/_utils/componentOptions'

const ALL = 'all'

export interface ChangelogFiltersProps {
  filter: ChangelogFilter
  packages: string[]
  releases: Release[]
  components: { value: string; label: string; group?: string }[]
  onChange: (next: Partial<ChangelogFilter>) => void
  onReset: () => void
}

export const ChangelogFilters: React.FC<ChangelogFiltersProps> = ({
  filter,
  packages,
  releases,
  components,
  onChange,
  onReset,
}) => (
  <div
    role="search"
    aria-label="Filter changes"
    className="flex flex-wrap items-end gap-space-sm"
  >
    <div className="w-40">
      <Select
        label="Package"
        fullWidth
        value={filter.pkg ?? ALL}
        options={[
          { value: ALL, label: 'All packages' },
          ...packages.map(name => ({ value: name, label: packageLabel(name) })),
        ]}
        onChange={value => onChange({ pkg: value === ALL ? undefined : value })}
      />
    </div>
    <div className="w-48">
      <Select
        label="Change type"
        fullWidth
        value={filter.type ?? ALL}
        options={[
          { value: ALL, label: 'All changes' },
          ...CHANGE_TYPES.map(info => ({
            value: info.type,
            label: info.label,
          })),
        ]}
        onChange={value =>
          onChange({ type: value === ALL ? undefined : (value as ChangeType) })
        }
      />
    </div>
    {releases.length > 0 && (
      <div className="w-48">
        <ComboBox
          label="Version"
          fullWidth
          placeholder="Find a version"
          emptyMessage="No version matches"
          groupBy="group"
          value={filter.version ?? ALL_VERSIONS}
          options={versionOptions(releases)}
          onChange={value =>
            onChange({ version: value === ALL_VERSIONS ? undefined : value })
          }
        />
      </div>
    )}
    {components.length > 1 && (
      <div className="w-52">
        <ComboBox
          label="Component"
          fullWidth
          placeholder="Find a component"
          emptyMessage="No component matches"
          groupBy="group"
          value={filter.component ?? ALL_COMPONENTS}
          options={components}
          onChange={value =>
            onChange({
              component: value === ALL_COMPONENTS ? undefined : value,
            })
          }
        />
      </div>
    )}
    <div className="min-w-56 flex-1">
      <Input
        type="search"
        label="Search changes"
        fullWidth
        icon={<FiSearch aria-hidden />}
        value={filter.query ?? ''}
        onChange={event => onChange({ query: event.target.value || undefined })}
      />
    </div>
    {isFiltering(filter) && (
      <Button variant="outlineSecondary" onClick={onReset}>
        Clear filters
      </Button>
    )}
  </div>
)
