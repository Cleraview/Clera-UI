'use client'

import React, { useEffect, useMemo, useState } from 'react'
import { FiPlay } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { useEasePresets } from '@/components/bezier-editor/_hooks/useEasePresets'
import type { EasePreset } from '@/components/bezier-editor/_hooks/useEasePresets'
import { useDebouncedCommit } from '@/components/bezier-editor/_hooks/useDebouncedCommit'
import { usePlayback } from '@/components/bezier-editor/_hooks/usePlayback'
import {
  formatBezier,
  isSameBezier,
  type BezierPoints,
} from '@/components/bezier-editor/_utils/cubicBezier'
import { CSS_KEYWORD_CURVES } from '@/components/bezier-editor/_utils/cssKeywordCurves'
import { resolveEasing } from '@/components/bezier-editor/_utils/resolveEasing'
import { BezierCurve } from '@/components/bezier-editor/BezierCurve'
import { BezierPresets } from '@/components/bezier-editor/BezierPresets'
import { BezierValueField } from '@/components/bezier-editor/BezierValueField'
import { axisLabel } from '@/components/bezier-editor/styles'

export interface BezierEditorProps {
  value: string
  onValueChange: (value: string) => void
}

const FALLBACK_CURVE = CSS_KEYWORD_CURVES.ease
const CUSTOM_LABEL = 'Custom'

const pointsOf = (value: string) =>
  resolveEasing(value, document.documentElement) ?? FALLBACK_CURVE

export const BezierEditor: React.FC<BezierEditorProps> = ({
  value,
  onValueChange,
}) => {
  const presets = useEasePresets()
  const playback = usePlayback()
  const committed = useMemo(() => pointsOf(value), [value])
  const [draft, setDraft] = useState<BezierPoints>(committed)

  useEffect(() => {
    setDraft(current =>
      isSameBezier(current, committed) ? current : committed
    )
  }, [committed])

  const pointsCommit = useDebouncedCommit<BezierPoints>(points => {
    if (!isSameBezier(points, committed)) onValueChange(formatBezier(points))
  })

  const commitPoints = (points: BezierPoints) => {
    setDraft(points)
    pointsCommit.schedule(points)
  }

  const selectPreset = (preset: EasePreset) => {
    pointsCommit.cancel()
    setDraft(preset.points)
    if (preset.value !== value) onValueChange(preset.value)
  }

  const selectedPreset = isSameBezier(draft, committed)
    ? presets.find(preset => preset.value === value)
    : undefined
  const timing = formatBezier(draft)

  return (
    <div className="flex flex-col gap-space-md sm:flex-row">
      <div className="-my-space-xs overflow-hidden rounded-md border border-ds-default sm:max-h-[480px] sm:w-[212px] sm:shrink-0 sm:overflow-y-auto">
        <BezierPresets
          presets={presets}
          selectedValue={selectedPreset?.value ?? null}
          onSelect={selectPreset}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col pr-space-md">
        <div className="grid grid-cols-[auto_1fr] items-center gap-x-space-xs">
          <div className="col-start-2 flex items-center gap-space-sm pb-space-sm">
            <Button
              type="button"
              size="sm"
              variant="outlineSecondary"
              icon={<FiPlay />}
              aria-label="Play curve preview"
              onClick={playback.play}
              className="rounded-full"
            />
            <span className="truncate text-ds-heading-sm! font-semibold text-ds-default">
              {selectedPreset?.label ?? CUSTOM_LABEL}
            </span>
          </div>
          <span
            aria-hidden="true"
            className={`${axisLabel} rotate-180 [writing-mode:vertical-rl]`}
          >
            Progress
          </span>
          <BezierCurve
            points={draft}
            timing={timing}
            playback={playback.phase}
            onDraft={setDraft}
            onCommit={commitPoints}
          />
          <span
            aria-hidden="true"
            className={`${axisLabel} col-start-2 text-center`}
          >
            Time
          </span>
          <div className="col-start-2 pt-space-xs">
            <BezierValueField value={timing} />
          </div>
        </div>
      </div>
    </div>
  )
}
