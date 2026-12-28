import { useMemo, useState, type SyntheticEvent } from 'react'
import { useClassCatalog } from './useClassCatalog'
import {
  classTokenParts,
  unknownClasses,
} from '@/blocks/playground/class-input/_utils/classes'

export const useClassTokens = (value: string) => {
  const catalog = useClassCatalog()
  const [caret, setCaret] = useState<number | null>(null)

  const parts = useMemo(
    () => classTokenParts(value, { catalog, caret }),
    [value, catalog, caret]
  )
  const unknown = useMemo(() => unknownClasses(parts), [parts])

  const trackCaret = (event: SyntheticEvent<HTMLInputElement>) =>
    setCaret(event.currentTarget.selectionStart)
  const clearCaret = () => setCaret(null)

  return { parts, unknown, trackCaret, clearCaret }
}
