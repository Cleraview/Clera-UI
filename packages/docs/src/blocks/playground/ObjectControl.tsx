import React, { useState } from 'react'
import { FiEdit2 } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { Dialog } from '@ui/components/dialog'
import {
  cloneDraft,
  summarizeValue,
  type PlaygroundFieldsConfig,
} from '@/utils/playground/playgroundFields'
import { EditorProvider } from '@/contexts/playground-editor/EditorContext'
import { ListEditor, ObjectFields } from './FieldEditors'

export interface ObjectControlProps {
  name: string
  value: unknown
  typeSummary?: string
  fields?: PlaygroundFieldsConfig
  args: Record<string, unknown>
  onChange: (value: unknown) => void
}

export const isListType = (summary = '') => /\[\]$|^Array</.test(summary.trim())

export const ObjectControl: React.FC<ObjectControlProps> = ({
  name,
  value,
  typeSummary,
  fields = {},
  args,
  onChange,
}) => {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<unknown>(undefined)
  const summary = summarizeValue(value)
  const list =
    Array.isArray(value) || (value === undefined && isListType(typeSummary))

  const openEditor = () => {
    setDraft(cloneDraft(value ?? (list ? [] : {})))
    setOpen(true)
  }

  const apply = () => {
    onChange(draft)
    setOpen(false)
  }

  return (
    <>
      <div className="flex items-center gap-space-sm rounded-md border border-ds-default bg-ds-elevation-surface px-space-sm py-space-xs">
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-label-sm! font-semibold text-ds-default">
            {summary.count}
          </span>
          {summary.preview && (
            <span
              title={summary.preview}
              className="truncate text-label-sm! text-ds-subtle"
            >
              {summary.preview}
            </span>
          )}
        </div>
        <Button
          type="button"
          size="sm"
          variant="outlinePrimary"
          icon={<FiEdit2 className="size-4" />}
          aria-haspopup="dialog"
          aria-label={`Edit ${name}`}
          onClick={openEditor}
        >
          Edit
        </Button>
      </div>

      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={`Edit ${name}`}
        description={typeSummary}
        size="md"
        overlayClassName="z-[9999]"
      >
        <Dialog.Content className="max-h-[60vh] overflow-y-auto">
          <EditorProvider
            value={{
              draft,
              fields,
              args,
              setDraft: update => setDraft(update),
            }}
          >
            {list ? (
              <ListEditor path={[]} />
            ) : (
              <ObjectFields path={[]} siblings={[draft]} />
            )}
          </EditorProvider>
        </Dialog.Content>
        <Dialog.Footer>
          <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button type="button" onClick={apply}>
            Apply
          </Button>
        </Dialog.Footer>
      </Dialog>
    </>
  )
}
