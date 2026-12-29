import { useCallback, useId, useMemo, useRef } from 'react'
import {
  FiAlertCircle,
  FiCheckCircle,
  FiChevronDown,
  FiChevronRight,
} from 'react-icons/fi'
import { tokenize } from '@ui/components/code-block/tokenize'
import { ClassSuggestions } from '@editor/components/class-input/ClassSuggestions'
import { CodeLine } from './CodeLine'
import { cn } from '@ui/utils/tailwind'
import { useClassAutocomplete } from '@editor/components/class-input/_hooks/useClassAutocomplete'
import { useCodeEditing } from './_hooks/useCodeEditing'
import { useCodeFolding } from './_hooks/useCodeFolding'
import {
  classSuggestionsAt,
  type SuggestionRequest,
} from '@editor/components/class-input/_utils/classes'
import { textareaCaretRect } from '@editor/components/class-input/_utils'
import { isCaretInView } from './_utils/caretInView'
import { jsonCursorAt } from './_utils/json'
import { keySuggestions, keySurroundings } from './_utils/keySuggestions'
import type { Path } from '@editor/utils/playground/playgroundFields'
import type { FoldView } from './_utils/folding'
import type { KeyOption } from './_utils/keyOptionsAt'
import type { JsonIssue } from './_utils/json'
import { jsonEditorStyles as styles } from './styles'

const LINE_HEIGHT = 24

interface JsonCodeEditorProps {
  label: string
  value: string
  issues: JsonIssue[]
  isClassKey?: (key?: string) => boolean
  keysAt?: (path: Path, currentKey?: string) => KeyOption[]
  fillHeight?: boolean
  onChange: (value: string) => void
}

const offsetOf = (text: string, issue: JsonIssue) =>
  text
    .split('\n')
    .slice(0, issue.line - 1)
    .reduce((total, line) => total + line.length + 1, issue.column - 1)

const markerColumnsByLine = (view: FoldView) => {
  const columns = new Map<number, number[]>()
  view.markerOffsets.forEach(offset => {
    const before = view.text.slice(0, offset)
    const line = before.split('\n').length - 1
    const column = offset - (before.lastIndexOf('\n') + 1)
    columns.set(line, [...(columns.get(line) ?? []), column])
  })
  return columns
}

const hasErrorBetween = (lines: Set<number>, first: number, last: number) =>
  [...lines].some(line => line >= first && line <= last)

const problemCount = (count: number) =>
  `${count} ${count === 1 ? 'problem' : 'problems'}`

export const JsonCodeEditor = ({
  label,
  value,
  issues,
  isClassKey,
  keysAt,
  fillHeight = false,
  onChange,
}: JsonCodeEditorProps) => {
  const issuesId = useId()
  const frameRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const getElement = useCallback(() => textareaRef.current, [])
  const hintId = useId()
  const tabHintId = useId()
  const suggestHintId = useId()
  const scrollToLine = useCallback((line: number) => {
    frameRef.current?.scrollTo({
      top: Math.max(0, (line - 3) * LINE_HEIGHT),
    })
  }, [])
  const folding = useCodeFolding({
    value,
    onChange,
    getTextarea: getElement,
    scrollToLine,
  })
  const visibleText = folding.view.text
  const suggestAt = useCallback(
    (request: SuggestionRequest) => {
      const cursor = jsonCursorAt(request.text, request.caret)
      if (cursor?.kind === 'value')
        return isClassKey?.(cursor.key)
          ? classSuggestionsAt(request, cursor)
          : null
      if (!cursor || !keysAt) return null
      const isEmptyQuotedKey = cursor.isQuoted && cursor.start === cursor.end
      if (!request.isExplicit && !cursor.typed && !isEmptyQuotedKey) return null
      const currentKey = cursor.isQuoted
        ? request.text.slice(cursor.start, cursor.end)
        : undefined
      return keySuggestions(
        cursor,
        keysAt(cursor.path, currentKey),
        request.limit,
        keySurroundings(request.text, cursor)
      )
    },
    [isClassKey, keysAt]
  )
  const autocomplete = useClassAutocomplete({
    value: visibleText,
    onChange: folding.editVisible,
    getElement,
    suggestAt,
    caretRect: textareaCaretRect,
  })
  const editing = useCodeEditing({
    value: visibleText,
    getTextarea: getElement,
    onChange: folding.editVisible,
  })
  const lines = useMemo(() => tokenize(visibleText, 'json'), [visibleText])
  const lineTexts = useMemo(() => visibleText.split('\n'), [visibleText])
  const markerColumns = useMemo(
    () => markerColumnsByLine(folding.view),
    [folding.view]
  )
  const errorLines = new Set(issues.map(issue => issue.line))
  const hasIssues = issues.length > 0
  const { lineNumbers } = folding

  const lastLineOf = (index: number) =>
    (lineNumbers[index + 1] ?? lineNumbers[index] + 1) - 1

  const jumpTo = (issue: JsonIssue) => {
    textareaRef.current?.focus()
    folding.reveal(offsetOf(value, issue))
  }

  const describedBy = [
    issuesId,
    autocomplete.isEnabled && suggestHintId,
    tabHintId,
    hintId,
  ]
    .filter(Boolean)
    .join(' ')

  const closeWhenCaretScrollsAway = () => {
    const textarea = textareaRef.current
    const frame = frameRef.current
    if (!autocomplete.isOpen || !textarea || !frame) return
    if (!isCaretInView(textarea, frame)) autocomplete.close()
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (folding.onKeyDown(event)) return
    if (autocomplete.onKeyDown(event)) return
    editing.onKeyDown(event)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-space-sm">
      <div
        ref={frameRef}
        className={cn(
          styles.codeFrame,
          hasIssues && styles.codeFrameInvalid,
          fillHeight && styles.codeFrameFill
        )}
        onScroll={closeWhenCaretScrollsAway}
      >
        <div className={styles.codeGrid}>
          <div className={styles.gutter}>
            {lineNumbers.map((lineNumber, index) => {
              const range = folding.rangeByLine.get(lineNumber)
              const isFolded = range ? folding.isFolded(range) : false
              const FoldIcon = isFolded ? FiChevronRight : FiChevronDown
              return (
                <div key={index} className={styles.gutterRow}>
                  <span
                    aria-hidden
                    className={cn(
                      hasErrorBetween(
                        errorLines,
                        lineNumber,
                        lastLineOf(index)
                      ) && styles.gutterError
                    )}
                  >
                    {lineNumber}
                  </span>
                  {range ? (
                    <button
                      type="button"
                      tabIndex={-1}
                      aria-expanded={!isFolded}
                      aria-label={`Lines ${range.startLine} to ${range.endLine}`}
                      onClick={() => folding.toggle(range)}
                      className={cn(
                        styles.foldButton,
                        isFolded && styles.foldButtonFolded
                      )}
                    >
                      <FoldIcon aria-hidden className="size-3.5" />
                    </button>
                  ) : (
                    <span aria-hidden className={styles.foldSpacer} />
                  )}
                </div>
              )
            })}
          </div>
          <div className={styles.codeArea}>
            <pre aria-hidden className={styles.codeLines}>
              {lines.map((tokens, index) => (
                <CodeLine
                  key={index}
                  text={lineTexts[index] ?? ''}
                  tokens={tokens}
                  markerColumns={markerColumns.get(index) ?? []}
                  hasError={hasErrorBetween(
                    errorLines,
                    lineNumbers[index],
                    lastLineOf(index)
                  )}
                />
              ))}
            </pre>
            <textarea
              ref={textareaRef}
              aria-label={label}
              aria-invalid={hasIssues || undefined}
              aria-describedby={describedBy}
              {...autocomplete.ariaProps}
              aria-keyshortcuts="Control+Space Control+M Control+Shift+[ Control+Shift+] Meta+Shift+[ Meta+Shift+]"
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              wrap="off"
              value={visibleText}
              onChange={event => folding.editVisible(event.target.value)}
              onKeyDown={handleKeyDown}
              onKeyUp={autocomplete.onKeyUp}
              onClick={autocomplete.followCaret}
              onBlur={autocomplete.close}
              className={styles.textarea}
            />
          </div>
        </div>
      </div>
      <ClassSuggestions autocomplete={autocomplete} getElement={getElement} />
      <div className={styles.keyHints}>
        {autocomplete.isEnabled ? (
          <p id={suggestHintId} className={styles.keyHint}>
            <kbd className={styles.key}>Ctrl</kbd>
            <kbd className={styles.key}>Space</kbd> suggests keys and classes.
          </p>
        ) : null}
        <p id={tabHintId} aria-live="polite" className={styles.keyHint}>
          {editing.tabMovesFocus ? (
            <>
              <kbd className={styles.key}>Tab</kbd> moves focus. Press
              <kbd className={styles.key}>Ctrl</kbd>
              <kbd className={styles.key}>M</kbd> to indent with Tab again.
            </>
          ) : (
            <>
              <kbd className={styles.key}>Tab</kbd> indents. Press
              <kbd className={styles.key}>Ctrl</kbd>
              <kbd className={styles.key}>M</kbd> to let Tab move focus.
            </>
          )}
        </p>
      </div>
      <p id={hintId} className="sr-only">
        Press Control Shift left bracket to fold the block at the cursor and
        Control Shift right bracket to unfold it.
      </p>
      <div id={issuesId}>
        <p role="status" className={hasIssues ? 'sr-only' : styles.valid}>
          {hasIssues ? (
            problemCount(issues.length)
          ) : (
            <>
              <FiCheckCircle aria-hidden className="size-4" />
              Valid JSON
            </>
          )}
        </p>
        {hasIssues && (
          <ul className={styles.issues}>
            {issues.map(issue => (
              <li key={`${issue.line}:${issue.column}:${issue.message}`}>
                <button
                  type="button"
                  className={styles.issueButton}
                  onClick={() => jumpTo(issue)}
                >
                  <span aria-hidden className={styles.issueIconBox}>
                    <FiAlertCircle className={styles.issueIcon} />
                  </span>
                  <span>
                    Line {issue.line}: {issue.message}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
