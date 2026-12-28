import { useCallback, useEffect, useRef, useState } from 'react'
import {
  checkJsonText,
  formatJson,
  toEditorValue,
  type ClassKeyCheck,
  type JsonIssue,
  type JsonRules,
  type StoryValues,
} from '@/blocks/playground/json-editor/_utils/json'

const CHECK_DELAY = 250

type TextSource = 'tree' | 'code'

interface UseJsonDraftOptions {
  rules: JsonRules
  isList: boolean
  isClassKey?: ClassKeyCheck
}

type CommitResult =
  | { ok: true; value: unknown }
  | { ok: false; issues: JsonIssue[] }

export const isSyntaxIssue = (issue: JsonIssue) => issue.path === undefined

export const useJsonDraft = ({
  rules,
  isList,
  isClassKey,
}: UseJsonDraftOptions) => {
  const storyValues = useRef<StoryValues>(new Map())
  const textSource = useRef<TextSource>('tree')
  const [draft, setDraftState] = useState<unknown>(undefined)
  const [text, setText] = useState('')
  const [issues, setIssues] = useState<JsonIssue[]>([])

  const serialize = useCallback(
    (value: unknown) => formatJson(toEditorValue(value, storyValues.current)),
    []
  )

  const inspect = useCallback(
    (source: string) =>
      checkJsonText(source, rules, isList, storyValues.current, isClassKey),
    [rules, isList, isClassKey]
  )

  const check = useCallback(
    (source: string) => {
      const result = inspect(source)
      setIssues(result.issues)
      if (result.isParsed) setDraftState(result.value)
      return result
    },
    [inspect]
  )

  useEffect(() => {
    if (textSource.current !== 'code') return
    const timer = setTimeout(() => check(text), CHECK_DELAY)
    return () => clearTimeout(timer)
  }, [text, check])

  const showTree = (value: unknown) => {
    const serialized = serialize(value)
    setText(serialized)
    setIssues(inspect(serialized).issues)
  }

  const start = (value: unknown) => {
    storyValues.current = new Map()
    textSource.current = 'tree'
    setDraftState(value)
    showTree(value)
  }

  const updateDraft = (update: (current: unknown) => unknown) => {
    textSource.current = 'tree'
    setDraftState((current: unknown) => {
      const next = update(current)
      showTree(next)
      return next
    })
  }

  const editText = (next: string) => {
    textSource.current = 'code'
    setText(next)
  }

  const format = () => {
    const result = check(text)
    if (!result.isParsed) return
    textSource.current = 'tree'
    setText(serialize(result.value))
  }

  const commit = (): CommitResult => {
    const result = inspect(text)
    setIssues(result.issues)
    if (result.issues.length) return { ok: false, issues: result.issues }
    if (textSource.current !== 'code') return { ok: true, value: draft }
    setDraftState(result.value)
    return { ok: true, value: result.value }
  }

  return { draft, text, issues, start, updateDraft, editText, format, commit }
}
