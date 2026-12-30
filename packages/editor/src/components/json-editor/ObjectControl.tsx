import React, {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { FiEdit2, FiMaximize2, FiMinimize2 } from 'react-icons/fi'
import { MdErrorOutline } from 'react-icons/md'
import { Button } from '@ui/components/button'
import { Dialog } from '@ui/components/dialog'
import { Switch } from '@ui/components/form'
import { Tabs } from '@ui/components/tabs'
import { customToast } from '@ui/components/toast'
import { JsonCodeEditor } from './JsonCodeEditor'
import { ListEditor } from './ListEditor'
import { ObjectFields } from './ObjectFields'
import { PageToaster } from './PageToaster'
import { useMediaQuery } from '@ui/hooks/layout/use-media-query'
import { cn } from '@ui/utils/tailwind'
import {
  cloneDraft,
  summarizeValue,
  type Path,
  type PlaygroundFieldsConfig,
} from '@editor/utils/playground/playgroundFields'
import { ClassAutocompleteProvider } from '@editor/contexts/class-autocomplete/ClassAutocompleteContext'
import { EditorProvider } from '@editor/contexts/playground-editor/EditorContext'
import { isListType } from '@editor/utils/playground/isListType'
import { buildJsonRules } from './_utils/json'
import { holdsClasses } from '@editor/components/class-input/_utils/classes'
import { isSyntaxIssue, useJsonDraft } from './_hooks/useJsonDraft'
import { keyOptionsAt } from './_utils/keyOptionsAt'
import type { JsonIssue } from './_utils/json'
import { jsonEditorStyles as styles } from './styles'

const WIDE_QUERY = '(min-width: 768px)'

const problemCount = (issues: JsonIssue[]) =>
  issues.length === 1 ? '1 problem' : `${issues.length} problems`

export interface ObjectControlProps {
  name: string
  value: unknown
  typeSummary?: string
  fields?: PlaygroundFieldsConfig
  args: Record<string, unknown>
  onChange: (value: unknown) => void
}

const contentClassName = (isMaximized: boolean, isWide: boolean) => {
  if (isMaximized) return styles.maximizedContent
  return isWide ? styles.wideContent : styles.narrowContent
}

export const ObjectControl: React.FC<ObjectControlProps> = ({
  name,
  value,
  typeSummary,
  fields = {},
  args,
  onChange,
}) => {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState('fields')
  const [isAutocompleteOn, setIsAutocompleteOn] = useState(true)
  const [isMaximized, setIsMaximized] = useState(false)
  const maximizeRef = useRef<HTMLButtonElement>(null)
  const shouldFocusMaximize = useRef(false)

  useEffect(() => {
    if (!shouldFocusMaximize.current) return
    shouldFocusMaximize.current = false
    maximizeRef.current?.focus()
  }, [isMaximized])

  const toggleMaximized = () => {
    shouldFocusMaximize.current = true
    setIsMaximized(current => !current)
  }
  const isWide = useMediaQuery(WIDE_QUERY)
  const fieldsHeadingId = useId()
  const codeHeadingId = useId()
  const toasterId = useId()
  const summary = summarizeValue(value)
  const list =
    Array.isArray(value) || (value === undefined && isListType(typeSummary))
  const rules = useMemo(
    () => buildJsonRules(fields, typeSummary),
    [fields, typeSummary]
  )
  const isClassKey = useCallback(
    (key?: string) => holdsClasses(name, key),
    [name]
  )
  const editor = useJsonDraft({ rules, isList: list, isClassKey })
  const keysAt = useCallback(
    (path: Path, currentKey?: string) =>
      keyOptionsAt({
        draft: editor.draft,
        path,
        fields,
        rules,
        isList: list,
        currentKey,
      }),
    [editor.draft, fields, rules, list]
  )
  const hasIssues = editor.issues.length > 0
  const hasSyntaxError = editor.issues.some(isSyntaxIssue)

  const openEditor = () => {
    editor.start(cloneDraft(value ?? (list ? [] : {})))
    setView('fields')
    setOpen(true)
  }

  const apply = () => {
    const result = editor.commit()
    if (!result.ok) {
      customToast(`Can't apply ${name}`, {
        id: `${toasterId}-blocked`,
        toasterId,
        variant: 'destructive',
        icon: <MdErrorOutline aria-hidden />,
        description: `Fix ${problemCount(result.issues)} first. Each one is listed under the code.`,
        duration: 5000,
      })
      if (result.issues.some(isSyntaxIssue)) setView('code')
      return
    }
    onChange(result.value)
    setOpen(false)
  }

  const fieldsPane = (
    <div className={styles.pane}>
      <h3
        id={fieldsHeadingId}
        className={cn(styles.paneTitle, !isWide && 'sr-only')}
      >
        Fields
      </h3>
      {hasSyntaxError && (
        <p className={styles.staleNote}>
          Fix the code to keep editing here. These fields show the last valid
          version.
        </p>
      )}
      <div
        tabIndex={isWide ? 0 : undefined}
        aria-labelledby={isWide ? fieldsHeadingId : undefined}
        role={isWide ? 'region' : undefined}
        className={cn(isWide && styles.paneScroll)}
      >
        <div
          inert={hasSyntaxError || undefined}
          className={cn(hasSyntaxError && styles.staleTree)}
        >
          <EditorProvider
            value={{
              name,
              draft: editor.draft,
              fields,
              args,
              rules,
              isList: list,
              issues: editor.issues,
              setDraft: editor.updateDraft,
            }}
          >
            {list ? (
              <ListEditor path={[]} />
            ) : (
              <ObjectFields path={[]} siblings={[editor.draft]} />
            )}
          </EditorProvider>
        </div>
      </div>
    </div>
  )

  const MaximizeIcon = isMaximized ? FiMinimize2 : FiMaximize2

  const codePane = (
    <section
      aria-labelledby={codeHeadingId}
      className={isMaximized ? styles.codePaneMaximized : styles.codePane}
    >
      <div className={styles.paneHeader}>
        <h3
          id={codeHeadingId}
          className={cn(styles.paneTitle, !isWide && !isMaximized && 'sr-only')}
        >
          Code
        </h3>
        <div className={styles.paneActions}>
          <Switch
            size="sm"
            label="Autocomplete"
            checked={isAutocompleteOn}
            onChange={setIsAutocompleteOn}
          />
          <Button
            type="button"
            size="xs"
            variant="ghost"
            disabled={hasSyntaxError}
            onClick={editor.format}
          >
            Format
          </Button>
          <Button
            type="button"
            size="xs"
            variant="ghost"
            ref={maximizeRef}
            aria-label="Maximize editor"
            aria-pressed={isMaximized}
            icon={<MaximizeIcon className="size-4" />}
            onClick={toggleMaximized}
          />
        </div>
      </div>
      <JsonCodeEditor
        fillHeight={isMaximized}
        label={`${name} as JSON`}
        isClassKey={isClassKey}
        keysAt={keysAt}
        value={editor.text}
        issues={editor.issues}
        onChange={editor.editText}
      />
    </section>
  )

  return (
    <>
      <div className="flex items-center gap-space-sm rounded-md border border-ds-default bg-ds-elevation-surface px-space-sm py-space-xs">
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-ds-label-sm! font-semibold text-ds-default">
            {summary.count}
          </span>
          {summary.preview && (
            <span
              title={summary.preview}
              className="truncate text-ds-label-sm! text-ds-subtle"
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
        blur={false}
        title={`Edit ${name}`}
        description={
          typeSummary ? (
            <code className={styles.typeSummary}>{typeSummary}</code>
          ) : undefined
        }
        size={isMaximized ? 'full' : 'xl'}
        className={cn(isMaximized && styles.maximizedDialog)}
        overlayClassName="z-[9999]"
      >
        <ClassAutocompleteProvider value={isAutocompleteOn}>
          <Dialog.Content className={contentClassName(isMaximized, isWide)}>
            {isMaximized ? (
              codePane
            ) : isWide ? (
              <div className={styles.layout}>
                {codePane}
                {fieldsPane}
              </div>
            ) : (
              <Tabs value={view} onValueChange={setView}>
                <Tabs.List
                  aria-label="Editor view"
                  variant="segmented"
                  size="sm"
                  fullWidth
                >
                  <Tabs.Tab value="fields">Fields</Tabs.Tab>
                  <Tabs.Tab value="code">
                    {hasIssues ? `Code (${editor.issues.length})` : 'Code'}
                  </Tabs.Tab>
                </Tabs.List>
                <Tabs.Panel value="fields" className="pt-space-sm">
                  {fieldsPane}
                </Tabs.Panel>
                <Tabs.Panel value="code" className="pt-space-sm">
                  {codePane}
                </Tabs.Panel>
              </Tabs>
            )}
          </Dialog.Content>
        </ClassAutocompleteProvider>
        <Dialog.Footer>
          <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button type="button" onClick={apply}>
            Apply
          </Button>
        </Dialog.Footer>
      </Dialog>
      {open ? <PageToaster id={toasterId} /> : null}
    </>
  )
}
