import {
  type KnownField,
  type PlaygroundFieldConfig,
  type PlaygroundFieldsConfig,
} from '@editor/utils/playground/playgroundFields'

export const configFields = (fields: PlaygroundFieldsConfig): KnownField[] =>
  Object.entries(fields)
    .filter(([key]) => !key.startsWith('$'))
    .map(([key, config]) => [key, config as PlaygroundFieldConfig] as const)
    .filter(([, config]) => !config.readOnly)
    .map(([key, config]) => ({
      key,
      kind:
        config.kind === 'tags'
          ? ('array' as const)
          : config.kind === 'multiline' || !config.kind
            ? ('string' as const)
            : config.kind,
      sample: undefined,
    }))
