import { createContext, useContext } from 'react'
import type { PlaygroundFieldsConfig } from '@/utils/playground/playgroundFields'

interface EditorContextValue {
  draft: unknown
  fields: PlaygroundFieldsConfig
  args: Record<string, unknown>
  setDraft: (update: (draft: unknown) => unknown) => void
}

const EditorContext = createContext<EditorContextValue>({
  draft: undefined,
  fields: {},
  args: {},
  setDraft: () => undefined,
})

export const EditorProvider = EditorContext.Provider

export const useEditor = () => useContext(EditorContext)
