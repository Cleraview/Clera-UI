import { type SwatchState } from '@/contexts/swatches/SwatchContext'
import { matchesQuery } from '@/pages/foundations/color/_utils/tokens'

export const matching = (state: SwatchState) =>
  state.tokens.names.filter(name => matchesQuery(name, state.query))
