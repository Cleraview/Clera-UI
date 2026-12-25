import type { ArgType, Row } from '@/blocks/PropsTable'

export function collectRows(
  argTypes: Record<string, ArgType | undefined>
): Row[] {
  return Object.entries(argTypes)
    .filter((entry): entry is [string, ArgType] => {
      const [, argType] = entry
      return Boolean(argType) && !argType?.table?.disable
    })
    .map(([name, argType]) => ({
      name,
      description: argType.description ?? '',
      typeSummary: argType.table?.type?.summary ?? argType.type?.name ?? '',
      defaultValue: argType.table?.defaultValue?.summary,
      required: argType.type?.required ?? false,
    }))
}
