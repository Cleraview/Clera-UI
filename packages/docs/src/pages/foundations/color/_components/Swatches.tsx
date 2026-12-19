import React, { createContext, useContext, useMemo, useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import { Input } from '@ui/components/form/input'
import { cn } from '@ui/utils/tailwind'
import type { ContrastResult, Theme } from '@tokens/contrast'
import {
  useThemeTokens,
  useTokenContrast,
  type ThemeTokens,
  type TokenContrast,
} from '@/pages/foundations/color/_hooks/useThemeTokens'
import { hexOf } from '@/pages/foundations/color/_utils/palette'
import {
  groupOf,
  matchesQuery,
  toUtility,
  type TokenGroup,
} from '@/pages/foundations/color/_utils/tokens'
import { ContrastBadge } from './ContrastBadge'
import { CopyCode } from './CopyCode'

interface SwatchState {
  tokens: ThemeTokens
  contrast: Map<string, TokenContrast>
  query: string
  setQuery: (query: string) => void
}

const SwatchContext = createContext<SwatchState | null>(null)

export const SwatchProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const tokens = useThemeTokens()
  const contrast = useTokenContrast(tokens)
  const [query, setQuery] = useState('')
  const value = useMemo(
    () => ({ tokens, contrast, query, setQuery }),
    [tokens, contrast, query]
  )
  return (
    <SwatchContext.Provider value={value}>{children}</SwatchContext.Provider>
  )
}

SwatchProvider.displayName = 'SwatchProvider'

const useSwatches = () => {
  const state = useContext(SwatchContext)
  if (!state) throw new Error('Swatch components need a SwatchProvider')
  return state
}

const matching = (state: SwatchState) =>
  state.tokens.names.filter(name => matchesQuery(name, state.query))

export const SwatchSearch: React.FC = () => {
  const state = useSwatches()
  const count = matching(state).length
  return (
    <div className="not-prose sticky top-0 z-10 flex flex-col gap-space-xs bg-ds-elevation-surface py-space-sm">
      <Input
        type="search"
        label="Search tokens, like primary bold"
        icon={<FiSearch aria-hidden />}
        iconPosition="left"
        fullWidth
        value={state.query}
        onChange={event => state.setQuery(event.target.value)}
      />
      <span role="status" className="text-label-sm text-ds-subtle">
        {state.tokens.ready
          ? `${count} ${count === 1 ? 'token' : 'tokens'}`
          : 'Loading tokens'}
      </span>
    </div>
  )
}

SwatchSearch.displayName = 'SwatchSearch'

const FOREGROUND: TokenGroup[] = ['Text', 'Link', 'Icon']

const Sample: React.FC<{ name: string; theme: Theme }> = ({ name, theme }) => {
  const group = groupOf(name)
  const color = `var(${name})`
  if (FOREGROUND.includes(group))
    return (
      <span className="text-heading-xs font-semibold" style={{ color }}>
        Aa
      </span>
    )
  if (group === 'Border')
    return (
      <span
        className="block h-7 w-12 rounded-md border-2 bg-ds-elevation-surface"
        style={{ borderColor: color }}
      />
    )
  return (
    <span
      className={cn(
        'block h-7 w-12 rounded-md',
        group === 'Elevation' && 'border border-ds-default',
        theme === 'dark' && group === 'Elevation' && 'border-white/10'
      )}
      style={{ background: color }}
    />
  )
}

interface ThemeSwatchProps {
  name: string
  theme: Theme
  value?: string
  result?: ContrastResult
}

const ThemeSwatch: React.FC<ThemeSwatchProps> = ({
  name,
  theme,
  value,
  result,
}) => (
  <div className="flex flex-col items-start gap-1">
    <div
      data-theme={theme}
      className={cn(
        'flex items-center gap-space-sm rounded-md bg-ds-elevation-surface px-space-sm py-1.5 text-ds-subtle',
        theme === 'dark' ? 'dark' : 'border border-ds-default'
      )}
    >
      <span className="flex h-7 w-12 shrink-0 items-center justify-center">
        <Sample name={name} theme={theme} />
      </span>
      <span className="font-mono text-[11px] tabular-nums">
        {value ? hexOf(value) : ''}
      </span>
    </div>
    {result ? <ContrastBadge result={result} /> : null}
  </div>
)

export interface SwatchTableProps {
  group?: TokenGroup
  tokens?: string[]
  className?: string
}

const Table: React.FC<SwatchTableProps & { state: SwatchState }> = ({
  group,
  tokens,
  className,
  state,
}) => {
  const names = (tokens ?? matching(state)).filter(
    name => !group || groupOf(name) === group
  )
  if (!state.tokens.ready)
    return <p className="text-body-md text-ds-subtle">Loading tokens</p>
  if (!names.length)
    return (
      <p className="text-body-md text-ds-subtle">
        No tokens match your search.
      </p>
    )
  return (
    <div className={cn('not-prose overflow-x-auto', className)}>
      <table className="m-0! w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-ds-default text-label-sm text-ds-subtle">
            <th className="py-space-sm pr-space-sm font-medium">Token</th>
            <th className="w-44 px-space-xs py-space-sm font-medium">Light</th>
            <th className="w-44 py-space-sm pl-space-xs font-medium">Dark</th>
          </tr>
        </thead>
        <tbody>
          {names.map(name => {
            const contrast = state.contrast.get(name)
            return (
              <tr
                key={name}
                className="border-b border-ds-default align-middle"
              >
                <td className="py-space-sm pr-space-sm">
                  <div className="flex flex-col items-start">
                    <CopyCode
                      value={toUtility(name)}
                      className="text-[13px] font-medium"
                    />
                    <CopyCode value={name} className="text-ds-subtle" />
                    {contrast?.exemption &&
                    !contrast.light &&
                    !contrast.dark ? (
                      <span className="mt-1 px-1">
                        <ContrastBadge exemption={contrast.exemption} />
                      </span>
                    ) : null}
                  </div>
                </td>
                <td className="px-space-xs py-space-sm align-top">
                  <ThemeSwatch
                    name={name}
                    theme="light"
                    value={state.tokens.values.light[name]}
                    result={contrast?.light}
                  />
                </td>
                <td className="py-space-sm pl-space-xs align-top">
                  <ThemeSwatch
                    name={name}
                    theme="dark"
                    value={state.tokens.values.dark[name]}
                    result={contrast?.dark}
                  />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

const ConnectedTable: React.FC<SwatchTableProps> = props => (
  <Table {...props} state={useSwatches()} />
)

export const SwatchTable: React.FC<SwatchTableProps> = props =>
  useContext(SwatchContext) ? (
    <ConnectedTable {...props} />
  ) : (
    <SwatchProvider>
      <ConnectedTable {...props} />
    </SwatchProvider>
  )

SwatchTable.displayName = 'SwatchTable'
