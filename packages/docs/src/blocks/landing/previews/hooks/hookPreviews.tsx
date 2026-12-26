import type React from 'react'
import { HOOK_CARDS } from '@/blocks/landing/previews/hooks/hookCards'
import { HookCodeCard } from '@/blocks/landing/previews/hooks/HookCodeCard'
import type { HookCard } from '@/blocks/landing/previews/hooks/_types'

const previewOf = (hook: HookCard) => {
  const Preview: React.FC = () => <HookCodeCard hook={hook} />
  Preview.displayName = `${hook.name}Preview`
  return Preview
}

export const hookPreviews: Record<string, React.FC> = Object.fromEntries(
  HOOK_CARDS.map(hook => [`${hook.name}Preview`, previewOf(hook)])
)
