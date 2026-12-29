import type { ClassCatalog, ClassEntry } from './classCatalog'

interface PreviousSearch {
  catalog: ClassCatalog
  base: string
  candidates: ClassEntry[]
}

export const createNarrowedSearch = () => {
  let previous: PreviousSearch | null = null
  return {
    candidatesFor: (
      catalog: ClassCatalog,
      base: string,
      allEntries: ClassEntry[]
    ) =>
      previous?.catalog === catalog && base.startsWith(previous.base)
        ? previous.candidates
        : allEntries,
    remember: (
      catalog: ClassCatalog,
      base: string,
      candidates: ClassEntry[]
    ) => {
      previous = { catalog, base, candidates }
    },
  }
}
