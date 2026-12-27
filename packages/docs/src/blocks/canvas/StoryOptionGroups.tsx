'use client'

import React, { useId } from 'react'
import { Switch } from '@ui/components/form/switch'
import type {
  CanvasOptionValue,
  CanvasOptionValues,
} from '@/utils/canvas-preferences/types'
import { PreferenceGroup } from '@/blocks/canvas/PreferenceGroup'
import type {
  CanvasOptionGroup,
  CanvasStoryOption,
} from '@/blocks/canvas/_utils/storyOptions'
import { preferenceHeading, preferenceSection } from '@/blocks/canvas/styles'

interface StoryOptionGroupsProps {
  groups: CanvasOptionGroup[]
  values: CanvasOptionValues
  onChange: (key: string, value: CanvasOptionValue) => void
}

const StoryOptionField: React.FC<{
  option: CanvasStoryOption
  value: CanvasOptionValue | undefined
  onChange: (key: string, value: CanvasOptionValue) => void
}> = ({ option, value, onChange }) => {
  if (option.type === 'switch')
    return (
      <Switch
        label={option.label}
        checked={value === true}
        onChange={checked => onChange(option.key, checked)}
      />
    )
  return (
    <PreferenceGroup
      title={option.label}
      options={option.choices}
      value={typeof value === 'string' ? value : undefined}
      onChange={choice => onChange(option.key, choice)}
    />
  )
}

const StoryOptionGroup: React.FC<{
  group: CanvasOptionGroup
  values: CanvasOptionValues
  onChange: (key: string, value: CanvasOptionValue) => void
}> = ({ group, values, onChange }) => {
  const headingId = useId()
  return (
    <div role="group" aria-labelledby={headingId} className={preferenceSection}>
      <p id={headingId} className={preferenceHeading}>
        {group.title}
      </p>
      {group.items.map(option => (
        <StoryOptionField
          key={option.key}
          option={option}
          value={values[option.key]}
          onChange={onChange}
        />
      ))}
    </div>
  )
}

export const StoryOptionGroups: React.FC<StoryOptionGroupsProps> = ({
  groups,
  values,
  onChange,
}) => (
  <>
    {groups.map(group => (
      <StoryOptionGroup
        key={group.title}
        group={group}
        values={values}
        onChange={onChange}
      />
    ))}
  </>
)
