import { createContext, useContext } from 'react'
import {
  buildJsonRules,
  type JsonIssue,
  type JsonRules,
} from '@editor/components/json-editor/_utils/json'
import type { PlaygroundFieldsConfig } from '@editor/utils/playground/playgroundFields'

interface EditorContextValue {
  name: string
  draft: unknown
  fields: PlaygroundFieldsConfig
  args: Record<string, unknown>
  rules: JsonRules
  isList: boolean
  issues: JsonIssue[]
  setDraft: (update: (draft: unknown) => unknown) => void
}

const EditorContext = createContext<EditorContextValue>({
  name: '',
  draft: undefined,
  fields: {},
  args: {},
  rules: buildJsonRules(),
  isList: false,
  issues: [],
  setDraft: () => undefined,
})

export const EditorProvider = EditorContext.Provider

export const useEditor = () => useContext(EditorContext)
